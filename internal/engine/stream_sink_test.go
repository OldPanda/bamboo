package engine

import (
	"context"
	"database/sql/driver"
	"errors"
	"strings"
	"testing"
)

func TestRowConsumerRejectsMalformedValues(t *testing.T) {
	cols := []Column{{Name: "a"}, {Name: "b"}}
	sink := func([]Column, []*string) error { return nil }
	c := &rowConsumer{ctx: context.Background(), columns: cols, sink: sink}
	if err := c.consume([]driver.Value{"only"}); err == nil {
		t.Fatal("column mismatch accepted")
	}
	if err := c.consume([]driver.Value{int64(1), "b"}); err == nil {
		t.Fatal("non-text accepted")
	}
	if err := c.consume([]driver.Value{strings.Repeat("x", MaxCell+1), "b"}); err == nil {
		t.Fatal("oversized cell accepted")
	}
	wide := make([]driver.Value, 100)
	for i := range wide {
		wide[i] = strings.Repeat("x", MaxCell)
	}
	if err := c.consume(wide); err == nil {
		t.Fatal("oversized row accepted")
	}
	canceled, cancel := context.WithCancel(context.Background())
	cancel()
	c.ctx = canceled
	if err := c.consume([]driver.Value{"a", "b"}); err == nil {
		t.Fatal("canceled context accepted")
	}
	c.ctx = context.Background()
	c.sink = func([]Column, []*string) error { return errors.New("sink") }
	if err := c.consume([]driver.Value{"a", "b"}); err == nil {
		t.Fatal("sink error swallowed")
	}
}
