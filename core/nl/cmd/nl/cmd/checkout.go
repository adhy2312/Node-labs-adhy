package cmd

import (
	"fmt"
	"os"

	"github.com/nodelab/nl/pkg/repository"
	"github.com/spf13/cobra"
)

var checkoutCmd = &cobra.Command{
	Use:   "checkout <branch>",
	Short: "Switch to a design branch",
	Long:  `Updates the HEAD pointer to the specified design branch.`,
	Args:  cobra.ExactArgs(1),
	Run: func(cmd *cobra.Command, args []string) {
		cwd, err := os.Getwd()
		if err != nil {
			fmt.Println("Error:", err)
			os.Exit(1)
		}

		targetBranch := args[0]
		refName := fmt.Sprintf("refs/designs/%s", targetBranch)

		// Verify branch exists
		hash, err := repository.ReadRef(cwd, refName)
		if err != nil {
			fmt.Printf("Error reading branch %s: %v\n", targetBranch, err)
			os.Exit(1)
		}
		if hash == "" {
			fmt.Printf("error: design branch '%s' did not match any files\n", targetBranch)
			os.Exit(1)
		}

		// Update HEAD
		if err := repository.UpdateHEAD(cwd, refName, true); err != nil {
			fmt.Printf("Error updating HEAD: %v\n", err)
			os.Exit(1)
		}

		fmt.Printf("Switched to design branch '%s'\n", targetBranch)
	},
}

func init() {
	rootCmd.AddCommand(checkoutCmd)
}
