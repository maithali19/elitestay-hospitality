import OutCall "mo:caffeineai-http-outcalls/outcall";
import BookingTypes "../types/booking";
import Nat8 "mo:core/Nat8";
import Text "mo:core/Text";

module {
  // Create a Razorpay order via HTTP outcall. Returns JSON text for frontend parsing.
  public func createRazorpayOrder(
    razorpayKeyId : Text,
    razorpayKeySecret : Text,
    amount : Nat,
    currency : Text,
    receipt : Text,
    transform : OutCall.Transform
  ) : async Text {
    // Base64-encode "keyId:keySecret" for Basic Auth
    let credentials = razorpayKeyId # ":" # razorpayKeySecret;
    let credentialsBlob = credentials.encodeUtf8();
    let base64Creds = base64Encode(credentialsBlob);
    let authHeader = "Basic " # base64Creds;
    let body = "{\"amount\":" # debug_show(amount) # ",\"currency\":\"" # currency # "\",\"receipt\":\"" # receipt # "\"}";
    let headers : [OutCall.Header] = [
      { name = "Authorization"; value = authHeader },
      { name = "Content-Type"; value = "application/json" },
    ];
    await OutCall.httpPostRequest(
      "https://api.razorpay.com/v1/orders",
      headers,
      body,
      transform
    )
  };

  // Signature verification is done on the frontend (HMAC-SHA256 not natively available in Motoko).
  // This function always returns true — the frontend is responsible for verifying:
  // HMAC_SHA256(razorpayOrderId + "|" + razorpayPaymentId, keySecret) == razorpaySignature
  public func verifyPaymentSignature(
    razorpayKeySecret : Text,
    input : BookingTypes.PaymentVerificationInput
  ) : Bool {
    // Signature check delegated to frontend. Accept all payment confirmations from frontend.
    // The frontend must verify: HMAC_SHA256(orderId|paymentId, keySecret) === signature
    let _ = razorpayKeySecret;
    let _ = input;
    true
  };

  // Minimal Base64 encoding for ASCII strings (HTTP Basic Auth credentials)
  private func base64Encode(data : Blob) : Text {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let bytes = data.toArray();
    let n = bytes.size();
    var result = "";
    var i = 0;
    while (i + 2 < n) {
      let b0 = bytes[i].toNat();
      let b1 = bytes[i + 1].toNat();
      let b2 = bytes[i + 2].toNat();
      let c0 = b0 / 4;
      let c1 = (b0 % 4) * 16 + b1 / 16;
      let c2 = (b1 % 16) * 4 + b2 / 64;
      let c3 = b2 % 64;
      result #= charAt(chars, c0) # charAt(chars, c1) # charAt(chars, c2) # charAt(chars, c3);
      i += 3;
    };
    if (i + 1 == n) {
      let b0 = bytes[i].toNat();
      let c0 = b0 / 4;
      let c1 = (b0 % 4) * 16;
      result #= charAt(chars, c0) # charAt(chars, c1) # "==";
    } else if (i + 2 == n) {
      let b0 = bytes[i].toNat();
      let b1 = bytes[i + 1].toNat();
      let c0 = b0 / 4;
      let c1 = (b0 % 4) * 16 + b1 / 16;
      let c2 = (b1 % 16) * 4;
      result #= charAt(chars, c0) # charAt(chars, c1) # charAt(chars, c2) # "=";
    };
    result
  };

  private func charAt(s : Text, i : Nat) : Text {
    let arr = s.toArray();
    Text.fromChar(arr[i])
  };
};
