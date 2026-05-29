export async function onRequestPost(context) {
    try {
        const { request } = context;
        const body = await request.json();
        const { refNo, expectedAmount } = body;

        if (!refNo) {
            return new Response(JSON.stringify({ success: false, error: "กรุณาระบุเลขที่อ้างอิงธุรกรรม / Slip Reference No." }), {
                status: 400,
                headers: { "Content-Type": "application/json; charset=utf-8" }
            });
        }

        // Clean spaces
        const cleanRef = refNo.replace(/\s+/g, '').toUpperCase();

        // Check mock verification criteria:
        // In a real production system, this function calls a Bank API or Slip Verification API provider (e.g. GB Prime Pay, Easy Slip)
        // Here we simulate checking the transaction database or verifying the ref pattern
        const isValidPattern = /^[A-Z0-9]{10,18}$/.test(cleanRef);
        
        if (!isValidPattern) {
            return new Response(JSON.stringify({ 
                success: false, 
                error: "ไม่พบรหัสธุรกรรมนี้ในระบบ หรือรูปแบบของรหัสอ้างอิงสลิปไม่ถูกต้อง" 
            }), {
                status: 400,
                headers: { "Content-Type": "application/json; charset=utf-8" }
            });
        }

        // If the reference contains 'FAIL' or 'FAKE', simulate rejection
        if (cleanRef.includes('FAIL') || cleanRef.includes('FAKE')) {
            return new Response(JSON.stringify({ 
                success: false, 
                error: "สลิปโอนเงินปฏิเสธสิทธิ์การอนุมัติ (ธนาคารตรวจพบการปลอมแปลงสลิป หรือธุรกรรมไม่ถูกต้อง)" 
            }), {
                status: 400,
                headers: { "Content-Type": "application/json; charset=utf-8" }
            });
        }

        // Simulate successful verification
        // Default amount is the expected amount or 990 if not provided
        const amount = parseFloat(expectedAmount) || 990.00;

        const responsePayload = {
            success: true,
            transaction: {
                refNo: cleanRef,
                amount: amount,
                senderName: "คุณ สุนทร ภู่ระบาย (Verified)",
                bank: "ธนาคารกสิกรไทย (KBANK)",
                timestamp: new Date().toISOString()
            },
            message: "ตรวจสอบสลิปสำเร็จ ยอดเงินโอนตรงตามบิลบัญชี เรียบร้อยครับ"
        };

        return new Response(JSON.stringify(responsePayload), {
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });

    } catch (error) {
        return new Response(JSON.stringify({ success: false, error: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });
    }
}
