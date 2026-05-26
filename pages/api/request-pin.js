import { supabase } from "../../lib/supabase";

export default async function handler(req, res) {

  try {

    const { msisdn, clickid } = req.body;

    const apiUrl =
      `https://m.bolo2vas102.click/c/pin/297170/4033` +
      `?msisdn=${msisdn}` +
      `&token=${process.env.CP_TOKEN}` +
      `&cid=${clickid}`;

    console.log("REQUEST URL:", apiUrl);

    const response = await fetch(apiUrl);

    const data = await response.json();

    console.log("PIN RESPONSE:", data);

    // SUCCESS IF TXID EXISTS
    if (data.txid) {

      await supabase.from("leads").insert([
        {
          msisdn,
          clickid,
          txid: data.txid,
          carrier: "Etisalat",
          status: "pin_requested",
          payout: 3.5
        }
      ]);

      return res.status(200).json({
        success: true,
        txid: data.txid,
        message: "OTP Sent"
      });

    }

    return res.status(400).json({
      success: false,
      message: data.msg || "PIN Request Failed"
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

}