package events

import (
	"encoding/json"
	"fmt"
	"log"
	"os"

	"github.com/nats-io/nats.go"
)

type EventBus interface {
	Publish(subject string, data interface{}) error
	Close()
}

type NatsBus struct {
	nc *nats.Conn
	js nats.JetStreamContext
}

func NewNatsBus() (EventBus, error) {
	natsURL := os.Getenv("NATS_URL")
	if natsURL == "" {
		natsURL = nats.DefaultURL
	}

	nc, err := nats.Connect(natsURL)
	if err != nil {
		return nil, fmt.Errorf("failed to connect to nats: %w", err)
	}

	js, err := nc.JetStream()
	if err != nil {
		return nil, fmt.Errorf("failed to initialize jetstream: %w", err)
	}

	// Initialize the nodelab events stream if it doesn't exist
	streamName := "NODELAB_EVENTS"
	_, err = js.StreamInfo(streamName)
	if err != nil {
		_, err = js.AddStream(&nats.StreamConfig{
			Name:     streamName,
			Subjects: []string{"nodelab.>"},
		})
		if err != nil {
			log.Printf("Warning: failed to add stream %s, assuming it exists: %v", streamName, err)
		}
	}

	return &NatsBus{
		nc: nc,
		js: js,
	}, nil
}

func (b *NatsBus) Publish(subject string, data interface{}) error {
	bytes, err := json.Marshal(data)
	if err != nil {
		return fmt.Errorf("failed to marshal event data: %w", err)
	}

	_, err = b.js.Publish(subject, bytes)
	if err != nil {
		return fmt.Errorf("failed to publish event to %s: %w", subject, err)
	}
	return nil
}

func (b *NatsBus) Close() {
	if b.nc != nil {
		b.nc.Close()
	}
}
