package cmd

import (
	"fmt"
	"os"

	"github.com/nodelab/nl/pkg/repository"
	"github.com/spf13/cobra"
)

var statusCmd = &cobra.Command{
	Use:   "status",
	Short: "Show the engineering staging area status",
	Long:  `Displays paths that have differences between the index and the current HEAD wire.`,
	Run: func(cmd *cobra.Command, args []string) {
		cwd, err := os.Getwd()
		if err != nil {
			fmt.Println("Error:", err)
			os.Exit(1)
		}

		headTarget, isSymRef, err := repository.GetHEAD(cwd)
		if err != nil {
			fmt.Println("Error reading HEAD:", err)
			os.Exit(1)
		}

		if isSymRef {
			// Extract branch name from refs/designs/main
			branchName := headTarget
			if len(headTarget) > 13 {
				branchName = headTarget[13:]
			}
			fmt.Printf("On design branch %s\n\n", branchName)
		} else {
			fmt.Printf("HEAD detached at %s\n\n", headTarget)
		}

		idx, err := repository.ReadIndex(cwd)
		if err != nil {
			fmt.Println("Error reading index:", err)
			os.Exit(1)
		}

		if len(idx.Entries) == 0 {
			fmt.Println("Nothing to wire, engineering staging area clean.")
			return
		}

		fmt.Println("Changes to be wired:")
		fmt.Println("  (use \"nl wire\" to commit the snapshot)")
		fmt.Println()
		for path := range idx.Entries {
			fmt.Printf("\tnew engineering object: %s\n", path)
		}
		fmt.Println()
	},
}

func init() {
	rootCmd.AddCommand(statusCmd)
}
