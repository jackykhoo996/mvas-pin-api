import { supabase } from "../../lib/supabase";

export default async function handler(req, res) {

  try {

    const { txid, pin } = req.body;

    const apiUrl =
      `https://m.bolo2vas102.click/c/pin/verify` +
      `?txid=${txid}` +
      `&pin=${pin}` +
      `&token=${process.env.CP_TOKEN}`;

    const response = await fetch(apiUrl);

    const data = await response.json();

    console.log("VERIFY RESPONSE:", data);

    if (data.stateCode === 0) {

      const { data: lead } = await supabase
        .from("leads")
        .select("*")
        .eq("txid", txid)
        .single();

      const postback =
        `${process.env.VOLUUM_POSTBACK}` +
        `?cid=${lead.clickid}` +
        `&payout=3.5`;

      await fetch(postback);

      await supabase
        .from("leads")
        .update({
          status: "verify_success",
          pin
        })
        .eq("txid", txid);

      return res.status(200).json({
        success: true,
        message: "Subscription Success"
      });
    }

    if (data.stateCode === 2) {

      return res.status(200).json({
        success: false,
        message: "Processing"
      });
    }

    return res.status(400).json({
      success: false,
      message: "PIN Invalid"
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
}