package cmd

import (
	"fmt"
	"os"

	"github.com/nodelab/nl/pkg/repository"
	"github.com/spf13/cobra"
)

var initCmd = &cobra.Command{
	Use:   "init",
	Short: "Initialize a new, empty .nl repository",
	Long: `This command creates an empty .nl repository - basically a .nlab directory 
with subdirectories for objects, refs, hardware tracking, and AI embeddings.`,
	Run: func(cmd *cobra.Command, args []string) {
		cwd, err := os.Getwd()
		if err != nil {
			fmt.Printf("Error getting current directory: %v\n", err)
			os.Exit(1)
		}

		err = repository.Init(cwd)
		if err != nil {
			fmt.Printf("Initialization failed: %v\n", err)
			os.Exit(1)
		}

		fmt.Printf("Initialized empty NL repository in %s\n", cwd)
	},
}

func init() {
	rootCmd.AddCommand(initCmd)
}
