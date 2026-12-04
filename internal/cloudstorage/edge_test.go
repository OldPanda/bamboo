package cloudstorage

import (
	"os"
	"strings"
	"testing"
)

func TestEdgeNormalizeProviderMatrix(t *testing.T) {
	base := func() ConnectInput {
		return ConnectInput{Provider: "s3", Region: "us-west-2", Bucket: "valid-bucket", AccessKey: "AK", SecretKey: "SK"}
	}
	for name, mutate := range map[string]func(*ConnectInput){
		"missing region":    func(i *ConnectInput) { i.Region = "" },
		"bad region":        func(i *ConnectInput) { i.Region = "us-west-99" },
		"endpoint mismatch": func(i *ConnectInput) { i.Endpoint = "https://s3.eu-west-1.amazonaws.com" },
		"unknown provider":  func(i *ConnectInput) { i.Provider = "gcs" },
		"bucket ip":         func(i *ConnectInput) { i.Bucket = "192.168.1.1" },
		"access point":      func(i *ConnectInput) { i.Bucket = "bucket--x-s3" },
		"alias":             func(i *ConnectInput) { i.Bucket = "bucket-s3alias" },
		"mrap":              func(i *ConnectInput) { i.Bucket = "bucket.mrap" },
		"object lambda":     func(i *ConnectInput) { i.Bucket = "bucket--ol-s3" },
		"table bucket":      func(i *ConnectInput) { i.Bucket = "bucket--table-s3" },
		"punycode":          func(i *ConnectInput) { i.Bucket = "xn--bucket" },
		"prefix wildcard":   func(i *ConnectInput) { i.Prefix = "a*" },
		"empty access":      func(i *ConnectInput) { i.AccessKey = "" },
		"newline token":     func(i *ConnectInput) { i.SessionToken = "a\nb" },
	} {
		t.Run(name, func(t *testing.T) {
			i := base()
			mutate(&i)
			if _, _, err := normalize(i); err == nil {
				t.Fatal("accepted")
			}
		})
	}
	i := base()
	i.Region = "cn-north-1"
	c, _, err := normalize(i)
	if err != nil || c.Endpoint != "https://s3.cn-north-1.amazonaws.com.cn" || c.Region != "cn-north-1" {
		t.Fatal(c, err)
	}
	i = base()
	i.Region = "us-gov-west-1"
	c, _, err = normalize(i)
	if err != nil || !strings.HasSuffix(c.Endpoint, "amazonaws.com") {
		t.Fatal(c, err)
	}
}

func TestEdgeKeychainEmptyID(t *testing.T) {
	if os.Getenv("BAMBOO_KEYCHAIN_TEST") != "1" {
		t.Skip("opt-in native Keychain acceptance")
	}
	v := NewVault()
	err := v.Set("", Credentials{AccessKey: "a", SecretKey: "b"})
	if err == nil {
		_ = v.Delete("")
	}
	if err == nil || err.Error() != "cloud credential ID must not be empty" {
		t.Fatalf("expected an explicit empty ID error, got %v", err)
	}
}
