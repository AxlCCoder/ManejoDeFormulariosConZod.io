import * as z from 'https://esm.sh/zod@3.23.8';

export const schema = z.object ({
    nombreCompleto: z.string()
    .min (5, {message: 'El nombre debe tener al menos 5 caracteres'})
    .max (50, {message: 'El nombre no puede tener más de 50 caracteres'}),

    email: z.string()
    .email({message: 'El correo electronico debe ser valido'}),

    password: z.string()
        .min(8, {message: 'La contraseña debe tener al menos 8 caracteres'})
        .max(20, {message: 'La contraseña debe tener al menos 20 caracteres'})
        .regex(/[a-zA-Z]/, {message: 'La contraseña debe contener al menos una letra'})
        .regex(/\d/, {message: 'La contraseña debe contener al menos un número'})
        .regex(/[@$!%*?&]/, {message: 'La contraseña debe contener al menos un carácter especial'}),
    
})