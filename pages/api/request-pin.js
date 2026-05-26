import { supabase } from "../../lib/supabase";

export default async function handler(req, res) {

  try {

    const { msisdn, clickid } = req.body;

    // VALIDATION
    if (!msisdn) {
      return res.status(400).json({
        success: false,
        message: "Phone number required"
      });
    }

    const apiUrl =
      `https://m.bolo2vas102.click/c/pin/297170/4033` +
      `?msisdn=${msisdn}` +
      `&token=${process.env.CP_TOKEN}` +
      `&cid=${clickid || "test"}`;

    console.log("REQUEST URL:", apiUrl);

    // SEND REQUEST
    const response = await fetch(apiUrl);

    const data = await response.json();

    console.log("PIN RESPONSE:", data);

    /*
      SUCCESS ONLY IF:
      1. txid exists
      2. stateCode === 0
    */

    if (data.txid && data.stateCode === 0) {

      // SAVE TO SUPABASE
      const { error } = await supabase
        .from("leads")
        .insert([
          {
            msisdn,
            clickid: clickid || "test",
            txid: data.txid,
            carrier: "Etisalat",
            status: "pin_requested",
            payout: 3.5
          }
        ]);

      if (error) {
        console.log("SUPABASE ERROR:", error);
      }

      return res.status(200).json({
        success: true,
        txid: data.txid,
        message: "OTP Sent"
      });

    }

    // FAIL RESPONSE
    return res.status(400).json({
      success: false,
      message: data.msg || "OTP Not Sent"
    });

  } catch (error) {

    console.log("SERVER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

}