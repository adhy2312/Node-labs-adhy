package cmd

import (
	"fmt"
	"io"
	"os"

	"github.com/nodelab/nl/pkg/objects"
	"github.com/spf13/cobra"
)

var writeFlag bool

var hashObjectCmd = &cobra.Command{
	Use:   "hash-object [file]",
	Short: "Compute object ID and optionally creates a blob from a file",
	Args:  cobra.ExactArgs(1),
	Run: func(cmd *cobra.Command, args []string) {
		cwd, err := os.Getwd()
		if err != nil {
			fmt.Printf("Error getting current directory: %v\n", err)
			os.Exit(1)
		}

		filePath := args[0]
		content, err := os.ReadFile(filePath)
		if err != nil {
			fmt.Printf("Error reading file %s: %v\n", filePath, err)
			os.Exit(1)
		}

		if writeFlag {
			// Hash and write to CAS
			hash, err := objects.HashAndWrite(cwd, "blob", content)
			if err != nil {
				fmt.Printf("Error writing object: %v\n", err)
				os.Exit(1)
			}
			fmt.Println(hash)
		} else {
			fmt.Println("Error: currently only supports -w flag for testing writes")
			os.Exit(1)
		}
	},
}

func init() {
	hashObjectCmd.Flags().BoolVarP(&writeFlag, "write", "w", false, "Actually write the object into the object database")
	rootCmd.AddCommand(hashObjectCmd)
}

// Add a read-object command to verify reading works
var readObjectCmd = &cobra.Command{
	Use:   "read-object [hash]",
	Short: "Read the content of an object by its hash",
	Args:  cobra.ExactArgs(1),
	Run: func(cmd *cobra.Command, args []string) {
		cwd, err := os.Getwd()
		if err != nil {
			fmt.Printf("Error getting current directory: %v\n", err)
			os.Exit(1)
		}

		hash := args[0]
		obj, err := objects.ReadObject(cwd, hash)
		if err != nil {
			fmt.Printf("Error reading object %s: %v\n", hash, err)
			os.Exit(1)
		}
		
		// Just output content to stdout
		os.Stdout.Write(obj.Content)
	},
}

func init() {
	rootCmd.AddCommand(readObjectCmd)
}
