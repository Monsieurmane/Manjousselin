# Architecture rules

- Contact requests use the shared validation-and-insert helper and insert-only visitor access; never chain a read after submitting, because visitor requests are private.