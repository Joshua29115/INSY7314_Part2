module.exports = {
  FULL_NAME: /^[A-Za-z\s'-]{2,50}$/,
  USERNAME: /^[A-Za-z0-9._-]{3,20}$/,
  ID_NUMBER: /^\d{10,13}$/,
  ACCOUNT_NUMBER: /^\d{8,16}$/,
  PASSWORD: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_\-+=]{8,64}$/,
  CURRENCY: /^(ZAR|USD|EUR|GBP|AUD)$/,
  PROVIDER: /^SWIFT$/,
  SWIFT_CODE: /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/,
  AMOUNT: /^(?:\d{1,9})(?:\.\d{2})?$/
};
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
