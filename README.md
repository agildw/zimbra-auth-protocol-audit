# Audit.log Protocol Parser

This is a simple parser for the audit.log file in Zimbra.

## How to use

1. Copy the `audit.log` file to the same directory as the parser. the audit.log
   file is usually located in `/var/log/audit.log`
2. Run the parser using the following command: `node index.js`
3. The parser will generate a file called `out-${date}.json` with the parsed
   data.
