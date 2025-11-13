const Joi = require('joi');


const userValidator = Joi.object({
    username: Joi.string().required().trim().lowercase().messages({
        "string.base": "username stirng bo'lishi kerak",
        "string.empty": "username bo'sh bo'lishi mumkin emas",
        "any.required": "username kiritish majburiy"
    }),

    first_name: Joi.string()
        .min(3)
        .trim()
        .required()
        .messages({
            "string.base": "first_name faqat string bo‘lishi kerak!",
            "string.empty": "first_name bo‘sh bo‘lishi mumkin emas!",
            "any.required": "first_name kiritilishi kerak!"
        }),

    last_name: Joi.string()
        .min(3)
        .trim()
        .required()
        .messages({
            "string.base": "last_name faqat string bo‘lishi kerak!",
            "string.empty": "last_name bo‘sh bo‘lishi mumkin emas!",
            "any.required": "last_name kiritilishi kerak!"
        }),

    email: Joi.string()
        .email()
        .lowercase()
        .trim()
        .required()
        .messages({
            "string.base": "email faqat string bo‘lishi kerak!",
            "string.email": "email formati to‘g‘ri emas!",
            "string.empty": "email bo‘sh bo‘lishi mumkin emas!",
            "any.required": "email kiritilishi kerak!"
        }),

    password: Joi.string()
        .trim()
        .min(3)
        .max(15)
        .pattern(new RegExp('^(?=.*[A-Z])(?=.*[0-9])'))
        .required()
        .messages({
            'string.pattern.base': 'Parolda kamida 1 ta katta harf va 1 ta raqam bo‘lishi kerak!',
            'string.min': 'Parol kamida {#limit} belgidan iborat bo‘lishi kerak!',
            'string.max': 'Parol {#limit} belgidan oshmasligi kerak!',
            'string.empty': 'Parol bo‘sh bo‘lishi mumkin emas!',
            'any.required': 'Parol kiritilishi majburiy!'
        })
});

module.exports = userValidator;