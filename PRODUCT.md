# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People creating, recreating, or rotating a password for a website.

## Product Purpose

Generate a distinct password for each website from a single master secret. A user can recreate a password with the same inputs.

## Operating Context

The generator runs in the browser. Users supply their master secret and website, match the website's password rules, and copy the result. They can change the version to rotate a password and keep a record of settings they customize.

## Capabilities and Constraints

- Inputs include the master secret, normalized website, password length, character sets, version, and algorithm.
- The default is Argon2id, version 1, 16 characters, and all four character sets enabled.
- Keylio has no account, vault, or sync service. Passwords are masked until revealed. Copying writes to the device clipboard.
- Changing the interface must preserve password derivation and existing outputs.

## Brand Commitments

Keylio is open source. The guide explains how to reproduce passwords, and the security page describes local processing, clipboard behavior, and algorithm fallback.
