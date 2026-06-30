package cmd

import (
	"fmt"
	"os"

	"github.com/nodelab/nl/pkg/objects"
	"github.com/nodelab/nl/pkg/repository"
	"github.com/spf13/cobra"
)

var message string

var wireCmd = &cobra.Command{
	Use:   "wire",
	Short: "Record changes to the repository (snapshot)",
	Run: func(cmd *cobra.Command, args []string) {
		if message == "" {
			fmt.Println("Error: --message (-m) is required")
			os.Exit(1)
		}

		cwd, err := os.Getwd()
		if err != nil {
			fmt.Printf("Error getting current directory: %v\n", err)
			os.Exit(1)
		}
		repoRoot := cwd

		// 1. Read Index
		idx, err := repository.ReadIndex(repoRoot)
		if err != nil {
			fmt.Printf("Error reading index: %v\n", err)
			os.Exit(1)
		}

		if len(idx.Entries) == 0 {
			fmt.Println("Nothing to wire (index is empty). Use 'nl add' to stage files.")
			return
		}

		// 2. Build Tree
		tree := &objects.Tree{
			Entries: make([]objects.TreeEntry, 0, len(idx.Entries)),
		}
		for _, entry := range idx.Entries {
			tree.Entries = append(tree.Entries, entry)
		}

		// 3. Write Tree
		treeHash, err := objects.WriteTree(repoRoot, tree)
		if err != nil {
			fmt.Printf("Error writing tree: %v\n", err)
			os.Exit(1)
		}

		// 4. Get Parent Wire from HEAD
		parentHash, _ := repository.ResolveHEAD(repoRoot)

		// 5. Create Wire
		wire := objects.NewWire(treeHash, parentHash, "Engineer <eng@nodelab.io>", message)

		// 6. Write Wire
		wireHash, err := objects.WriteWire(repoRoot, wire)
		if err != nil {
			fmt.Printf("Error writing wire: %v\n", err)
			os.Exit(1)
		}

		// 7. Update Ref (HEAD)
		headTarget, isSymRef, err := repository.GetHEAD(repoRoot)
		if err != nil {
			fmt.Printf("Error reading HEAD: %v\n", err)
			os.Exit(1)
		}

		if isSymRef {
			if err := repository.UpdateRef(repoRoot, headTarget, wireHash); err != nil {
				fmt.Printf("Error updating branch reference: %v\n", err)
				os.Exit(1)
			}
		} else {
			if err := repository.UpdateHEAD(repoRoot, wireHash, false); err != nil {
				fmt.Printf("Error updating detached HEAD: %v\n", err)
				os.Exit(1)
			}
		}

		fmt.Printf("[%s] %s\n", wireHash[:7], message)
	},
}

func init() {
	wireCmd.Flags().StringVarP(&message, "message", "m", "", "Wiring message")
	rootCmd.AddCommand(wireCmd)
}
