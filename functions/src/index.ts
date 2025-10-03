import { setGlobalOptions } from "firebase-functions";
import { onRequest } from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import fetch from "node-fetch";

setGlobalOptions({ maxInstances: 10 });

// 🔑 Pesapal Credentials
const PESA_CONSUMER_KEY = "f2zYnud4nhsmR+bHnWOCMO1XJnyCb3U6";
const PESA_CONSUMER_SECRET = "Fo/I2JKJze7Xo0NuhIBZmhRozQY=";
const PESA_BASE_URL = "https://pay.pesapal.com/v3"; // use sandbox if testing: https://cybqa.pesapal.com/pesapalv3

// --------------------
// ✅ 1. Get OAuth token
// --------------------
async function getPesapalToken() {
  const response = await fetch(`${PESA_BASE_URL}/api/Auth/RequestToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      consumer_key: PESA_CONSUMER_KEY,
      consumer_secret: PESA_CONSUMER_SECRET,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch token: ${response.statusText}`);
  }

  const data = (await response.json()) as { token: string };
  return data.token; // Pesapal returns { token: "..." }
}

// --------------------
// ✅ 2. Initiate payment
// --------------------
export const pesapalPay = onRequest(async (req, res) => {
  try {
    const { phoneNumber, amount, orderId, description } = req.body;

    const token = await getPesapalToken();

    const orderRequest = {
      id: orderId,
      currency: "KES",
      amount,
      description,
      callback_url: "https://riofish-app.web.app/pesapal/callback",
      notification_id: "", // can be left blank if already set in dashboard
      branch: "Online",
      billing_address: {
        phone_number: phoneNumber,
        email_address: "customer@email.com",
        country_code: "KE",
        first_name: "Customer",
        last_name: "RioFish",
      },
    };

    const response = await fetch(`${PESA_BASE_URL}/api/Transactions/SubmitOrderRequest`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderRequest),
    });

    const data = (await response.json()) as Record<string, any>;
    logger.info("Pesapal Pay Response", data);

    res.status(200).json(data);
  } catch (error: any) {
    logger.error("Pesapal Payment Error", error);
    res.status(500).json({ error: error.message });
  }
});

// --------------------
// ✅ 3. IPN Listener
// --------------------
export const pesapalIPN = onRequest((req, res) => {
  logger.info("Pesapal IPN received", req.body);
  res.status(200).send("IPN received");
});

// --------------------
// ✅ 4. Callback URL
// --------------------
export const pesapalCallback = onRequest((req, res) => {
  logger.info("Pesapal Callback received", req.query);
  res.redirect("https://riofish-app.web.app/payment-success");
});
