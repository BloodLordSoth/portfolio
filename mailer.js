import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config()

export async function sendMail(email, subject, message){

    const mail = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: 'allhailsoth@gmail.com',
            pass: process.env.MAIL_ACCESS
        }
    })

    await mail.sendMail({
        to: email,
        subject: subject,
        text: message
    })

    return 'Mail has been delivered'
}
