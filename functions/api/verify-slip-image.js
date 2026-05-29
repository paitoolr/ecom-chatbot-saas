/* ==========================================================================
   Cloudflare Pages Function - AI OCR Bank Slip Extractor API
   Path: /functions/api/verify-slip-image.js
   ========================================================================== */

export async function onRequest(context) {
    // 1. Check HTTP Method
    if (context.request.method !== 'POST') {
        return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
            status: 405,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        // 2. Load API Key
        const geminiApiKey = context.env.GEMINI_API_KEY;
        if (!geminiApiKey) {
            return new Response(JSON.stringify({ 
                error: 'Configuration Error: Missing GEMINI_API_KEY' 
            }), {
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 3. Read Body
        const { image, expectedAmount } = await context.request.json();
        if (!image) {
            return new Response(JSON.stringify({ 
                error: 'Bad Request: Missing base64 image data' 
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 4. Parse Base64 Header (e.g. data:image/png;base64,xxxx...)
        const matches = image.match(/^data:(image\/[a-z]+);base64,(.+)$/);
        if (!matches || matches.length !== 3) {
            return new Response(JSON.stringify({ 
                error: 'Bad Request: Invalid Base64 image format' 
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const mimeType = matches[1];
        const base64Data = matches[2];

        // 5. Construct Prompt & System Instruction for Bank Slip OCR
        const systemInstruction = `You are a bank slip scanning assistant.
Your task is to analyze the provided image of a Thai bank transfer slip and extract details into a structured JSON.
- Identify if the image is a valid Thai bank transfer slip.
- Extract the Transaction Reference Number (Reference No. or เลขที่อ้างอิง). Format it cleanly (e.g. 20260530xxxx).
- Extract the Transfer Amount (ยอดเงินโอน). It must be a number representing the Baht amount (e.g., 490.00).
- Extract the Time of Transfer (เวลาที่โอน).
- If the image is not a valid Thai bank transfer slip or details cannot be found, set success to false.`;

        const userPrompt = `Extract details from this Thai bank slip image. 
The expected transfer amount is: ${expectedAmount || 'unknown'} Baht.`;

        // 6. Build Multimodal Payload for Gemini 2.5 Flash
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`;
        
        const payload = {
            contents: [
                {
                    parts: [
                        { text: userPrompt },
                        {
                            inlineData: {
                                mimeType: mimeType,
                                data: base64Data
                            }
                        }
                    ]
                }
            ],
            systemInstruction: {
                parts: [
                    { text: systemInstruction }
                ]
            },
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: "OBJECT",
                    properties: {
                        success: { type: "BOOLEAN", description: "Set true if it is a valid bank transfer slip and details were successfully extracted" },
                        error: { type: "STRING", description: "Reason for failure if success is false" },
                        transaction: {
                            type: "OBJECT",
                            properties: {
                                refNo: { type: "STRING", description: "Reference No. / Transaction ID of the transfer" },
                                amount: { type: "NUMBER", description: "Total transfer amount in THB" },
                                time: { type: "STRING", description: "Time of transfer as written in the slip (e.g. 18:52 น.)" }
                            },
                            required: ["refNo", "amount"]
                        }
                    },
                    required: ["success"]
                }
            }
        };

        // 7. Request to Gemini API
        const response = await fetch(geminiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`Gemini API Error: ${response.status} - ${errText}`);
        }

        const data = await response.json();
        const geminiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (!geminiText) {
            throw new Error("No OCR output received from Gemini API");
        }

        const ocrResult = JSON.parse(geminiText);

        // 8. Return result
        return new Response(JSON.stringify(ocrResult), {
            status: 200,
            headers: { 
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            }
        });

    } catch (err) {
        return new Response(JSON.stringify({ 
            success: false, 
            error: err.message || 'Internal Server Error' 
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
