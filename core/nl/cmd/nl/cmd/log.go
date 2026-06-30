package cmd

import (
	"fmt"
	"os"
	"time"

	"github.com/nodelab/nl/pkg/objects"
	"github.com/nodelab/nl/pkg/repository"
	"github.com/spf13/cobra"
)

var logCmd = &cobra.Command{
	Use:   "log",
	Short: "Show the Wire revision history",
	Long:  `Traverses the DAG of Wires backwards from the current HEAD pointer.`,
	Run: func(cmd *cobra.Command, args []string) {
		cwd, err := os.Getwd()
		if err != nil {
			fmt.Println("Error:", err)
			os.Exit(1)
		}

		headHash, err := repository.ResolveHEAD(cwd)
		if err != nil {
			fmt.Println("Error resolving HEAD:", err)
			os.Exit(1)
		}

		if headHash == "" {
			fmt.Println("No wires (commits) yet.")
			return
		}

		currentHash := headHash
		for currentHash != "" {
			wire, err := objects.ReadWire(cwd, currentHash)
			if err != nil {
				fmt.Printf("Error reading wire %s: %v\n", currentHash, err)
				os.Exit(1)
			}

			fmt.Printf("wire %s\n", currentHash)
			fmt.Printf("Author: %s\n", wire.Author)
			fmt.Printf("Date:   %s\n\n", time.Unix(wire.Timestamp, 0).Format(time.RFC1123))
			fmt.Printf("    %s\n\n", wire.Message)

			currentHash = wire.Parent
		}
	},
}

func init() {
	rootCmd.AddCommand(logCmd)
}
