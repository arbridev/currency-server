#  Currency Server

This is a backend companion server app created for [Quick Personal Finance](https://github.com/arbridev/QuickPersonalFinance).

Check the mobile app on the **[App Store](https://apps.apple.com/app/quickpersonalfinance/id6448765356)**.

## Tooling

- Node
- [Frankfurter](https://frankfurter.dev/)

### Dependencies

- axios
- cron-parser
- dotenv
- express
- node-cron
- cors
- body-parser

### Development dependencies

- chai
- mocha
- nodemon

## Build

Rates are fetched from Frankfurter and do not need an API key. Make `UPDATE_KEY` available only if you want to update manually. This key should match the key property in the request body (JSON): 
```javascript
{
    "key": "replace_with_the_actual_key"
}
```

## License

Currency Server is released under the MIT license. See [LICENSE](https://github.com/arbridev/currency-server/blob/main/LICENSE) for details.
