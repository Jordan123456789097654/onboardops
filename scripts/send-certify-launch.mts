import { sendCertifyLaunchBroadcast } from "../src/lib/certify/launch-broadcast";

async function main() {
  const result = await sendCertifyLaunchBroadcast();
  console.log("Certify launch broadcast result:", JSON.stringify(result, null, 2));
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Failed to run Certify launch broadcast:", err);
    process.exit(1);
  });
