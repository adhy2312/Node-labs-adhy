package cmd

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/nodelab/nl/pkg/repository"
	"github.com/spf13/cobra"
)

var branchCmd = &cobra.Command{
	Use:   "branch [name]",
	Short: "List or create design branches",
	Long:  `Lists existing design branches or creates a new one pointing to the current HEAD wire.`,
	Run: func(cmd *cobra.Command, args []string) {
		cwd, err := os.Getwd()
		if err != nil {
			fmt.Println("Error:", err)
			os.Exit(1)
		}

		designsPath := filepath.Join(cwd, ".nlab", "refs", "designs")

		if len(args) == 0 {
			// List branches
			entries, err := os.ReadDir(designsPath)
			if err != nil {
				if os.IsNotExist(err) {
					return
				}
				fmt.Println("Error reading branches:", err)
				os.Exit(1)
			}

			headTarget, _, _ := repository.GetHEAD(cwd)
			currentBranch := ""
			if strings.HasPrefix(headTarget, "refs/designs/") {
				currentBranch = headTarget[13:]
			}

			for _, entry := range entries {
				if entry.IsDir() {
					continue
				}
				prefix := "  "
				if entry.Name() == currentBranch {
					prefix = "* "
				}
				fmt.Printf("%s%s\n", prefix, entry.Name())
			}
			return
		}

		// Create new branch
		newBranch := args[0]
		headHash, err := repository.ResolveHEAD(cwd)
		if err != nil {
			fmt.Println("Error resolving HEAD:", err)
			os.Exit(1)
		}
		
		if headHash == "" {
			fmt.Println("Cannot create a design branch: HEAD does not point to a valid wire yet.")
			os.Exit(1)
		}

		refName := fmt.Sprintf("refs/designs/%s", newBranch)
		if err := repository.UpdateRef(cwd, refName, headHash); err != nil {
			fmt.Printf("Error creating branch %s: %v\n", newBranch, err)
			os.Exit(1)
		}
		fmt.Printf("Created design branch %s\n", newBranch)
	},
}

func init() {
	rootCmd.AddCommand(branchCmd)
}
