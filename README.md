# Golang Handbook

Golang Handbook is a free, open-source guide to learning Go. It starts with your first `go run` and
works up to concurrent services and production patterns. Every page explains the idea in plain
language, shows short Go examples and points out the mistakes people usually make.

The guide is written for new Go developers and for developers coming from other languages who want
to write idiomatic Go, not just Go that compiles.

## What you'll find

The handbook is organized into seven chapters that build on each other:

- **Getting Started**: installing Go, the toolchain, modules, workspaces and your first program.
- **Fundamentals**: variables, types, functions, slices, maps, structs, interfaces, errors, generics
  and reflection.
- **Concurrency**: goroutines, channels, `select`, mutexes, atomics, context and common patterns like
  worker pools and pipelines.
- **Standard Library**: practical guides to packages you use every day, including `fmt`, `strings`,
  `io`, `net/http`, `encoding/json`, `database/sql` and `log/slog`.
- **Essential Packages**: widely used third-party packages for web services, gRPC, databases, Redis,
  Kafka, observability and CLI tools.
- **Testing**: unit tests, table-driven tests, integration tests, benchmarks, fuzzing, mocking and
  coverage.
- **Best Practices**: idiomatic Go, naming, project organization, error design, dependency management,
  performance, memory and code review.

## How to read it

If you're new to Go, start with **Getting Started** and work through **Fundamentals** and
**Concurrency** before moving on. Each chapter has a learning order in the sidebar, so following it
from top to bottom works well.

If you already know Go, jump straight to the chapter you need. Every page can stand on its own and
includes short examples.

The standard library comes before the third-party packages on purpose. Learn what Go ships with
before reaching for an external dependency.

## About the project

The site is open source. If you spot a mistake or want to improve an explanation, you can open an
issue or send a pull request. See [CONTRIBUTING.md](./CONTRIBUTING.md) for writing guidelines and
the checks to run before submitting a change.

## License

Golang Handbook is released under the [MIT License](./LICENSE). You can use, modify and share the
code and documentation as long as you keep the copyright notice.
