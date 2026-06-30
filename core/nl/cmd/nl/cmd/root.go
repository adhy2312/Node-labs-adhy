package cmd

import (
	"fmt"
	"os"

	"github.com/spf13/cobra"
)

var rootCmd = &cobra.Command{
	Use:   "nl",
	Short: "NL is the version control system for hardware engineering",
	Long: `NL is an ecosystem-first hardware version control system designed 
specifically for electronics engineering. It manages schematics, PCBs, BOMs, 
firmware, and AI metadata as a unified project.`,
}

func Execute() {
	if err := rootCmd.Execute(); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
