const fs = require("fs");
const path = require("path");

// const auditLog = fs.readFileSync(path.join(__dirname, "audit.log"), "utf8");
const fileName = "audit.log.2025-01-19";
const auditLog = fs.readFileSync(path.join(__dirname, fileName), "utf8");

const authLog = auditLog
  .split("\n")
  .filter((line) => line.includes("cmd=Auth;"));

const parsedAuthLog = authLog
  .map((line) => {
    //webmail
    if (line.includes("protocol=soap")) {
      // 2025-01-19 00:00:43,564 INFO  [qtp808447015-6097808] [name=no_reply@megasyariah.co.id;ip=192.168.17.69;port=42402;soapId=5e92f196;] security - cmd=Auth; account=no_reply@megasyariah.co.id; protocol=soap;
      const name = line.match(/name=(.*?);/)?.[1];

      if (!name) return null;
      return {
        name,
        protocol: "webmail",
      };
    }

    //   exchange
    if (line.includes("Microsoft-Server-ActiveSync")) {
      const name = line.match(/User=(.*?)%/)?.[1];
      if (!name) return null;
      return {
        name: decodeURI(name),
        protocol: "exchange",
      };
    }

    // pop3
    if (line.includes("protocol=pop3")) {
      const name = line.match(/account=(.*?);/)?.[1];
      if (!name) return null;
      return {
        name,
        protocol: "pop3",
      };
    }

    // imap
    if (line.includes("protocol=imap")) {
      const name = line.match(/account=(.*?);/)?.[1];
      if (!name) return null;
      return {
        name,
        protocol: "imap",
      };
    }
  })
  .filter((log) => log);

//   filter if name and protocol are same
const uniqueParsedAuthLog = parsedAuthLog.filter(
  (log, index, logs) =>
    logs.findIndex(
      (l) => l.name === log.name && l.protocol === log.protocol
    ) === index
);

fs.writeFileSync(
  path.join(__dirname, `out-${fileName}.json`),
  JSON.stringify(uniqueParsedAuthLog, null, 2)
);
