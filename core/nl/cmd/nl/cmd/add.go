package cmd

import (
	"fmt"
	"os"
	"path/filepath"

	"github.com/nodelab/nl/pkg/repository"
	"github.com/spf13/cobra"
)

var addCmd = &cobra.Command{
	Use:   "add [file]",
	Short: "Add file contents to the index",
	Args:  cobra.MinimumNArgs(1),
	Run: func(cmd *cobra.Command, args []string) {
		cwd, err := os.Getwd()
		if err != nil {
			fmt.Printf("Error getting current directory: %v\n", err)
			os.Exit(1)
		}

		// Find repo root (simplified: assume cwd is repo root for now)
		repoRoot := cwd 
		
		for _, file := range args {
			absPath, err := filepath.Abs(file)
			if err != nil {
				fmt.Printf("Error resolving path %s: %v\n", file, err)
				continue
			}

			if err := repository.AddFile(repoRoot, absPath); err != nil {
				fmt.Printf("Error adding file %s: %v\n", file, err)
				os.Exit(1)
			}
			fmt.Printf("Added '%s' to index\n", file)
		}
	},
}

func init() {
	rootCmd.AddCommand(addCmd)
}
