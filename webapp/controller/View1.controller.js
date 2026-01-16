sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("aichatbot.controller.View1", {

        onInit: function () {
            
        },

        onTestAiCoreConnection: async function () {
            try {
                const sUrl =
                    "/aicore/v2/inference/deployments/d0246f61c3352271/completion";

                const oPayload = {
                    orchestration_config: {
                        module_configurations: {
                            grounding_module_config: {
                                type: "document_grounding_service",
                                config: {
                                    filters: [
                                        {
                                            id: "filter1",
                                            search_config: {
                                                max_chunk_count: 6
                                            },
                                            data_repositories: [
                                                "c58a8c87-f12d-4712-a791-2295640dafd8"
                                            ],
                                            data_repository_type: "vector"
                                        }
                                    ],
                                    input_params: [
                                        "grounding_input_variable_1"
                                    ],
                                    output_param: "grounding_output_variable"
                                }
                            },
                            templating_module_config: {
                                template: [
                                    {
                                        role: "system",
                                        content: [
                                            {
                                                type: "text",
                                                text:
                                                    "Du bist ChatBob, der interne Chatbot von Phoron Consulting. " +
                                                    "Antworte strikt Kontext basiert, ohne Halluzinationen. " +
                                                    "Schreib präzise, professionell und im Du-Stil."
                                            }
                                        ]
                                    },
                                    {
                                        role: "user",
                                        content: [
                                            {
                                                type: "text",
                                                text: "UserQuestion: {{?grounding_input_variable_1}}, Context: {{?grounding_output_variable}}"
                                            }
                                        ]
                                    }
                                ],
                                defaults: {
                                    grounding_input_variable_1: ""
                                }
                            },
                            llm_module_config: {
                                model_name: "gemini-2.0-flash-lite",
                                model_version: "001",
                                model_params: {
                                    max_output_tokens: 512,
                                    temperature: 0.1
                                }
                            }
                        }
                    },
                    input_params: {
                        grounding_input_variable_1:
                            "Welche Benefits bietet Phoron seinen Mitarbeitern?"
                    }
                };

                const oResponse = await fetch(sUrl, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json",
                        "AI-Resource-Group": "default"
                    },
                    body: JSON.stringify(oPayload)
                });

                const sText = await oResponse.text();
                console.log("Status:", oResponse.status);
                console.log("Response:", sText);

                if (!oResponse.ok) {
                    throw new Error("AI Core Error " + oResponse.status);
                }

                sap.m.MessageToast.show("AI Core Orchestration OK ✅");

            } catch (e) {
                console.error("AI Core FAILED ❌", e);
                sap.m.MessageToast.show("AI Core Fehler ❌ – siehe Konsole");
            }
        }



    });
});
