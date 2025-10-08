const nodemailer = require('nodemailer');

// 1. Create a transporter object using your email service's SMTP details
const mailInfo = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'mouhcin-saber.benyammi@eftg-sup.com',
        pass: 'wmcl poxy ebej hnbp'   
    
    }
});

// 2. Define the email options (sender, recipient, subject, and content)
const mailOptions = {
    from: 'mouhcin-saber.benyammi@eftg-sup.com',      // Sender address
    to: 'faycalbenyammi@gmail.com',     // Recipient address
    subject: 'TEST-Sending Email with Nodemailer',
    text: 'This was an easy way to send an email from a Node.js application! sent with passion from Mouhcin Saber-GoMyCode.',
    html: '<b>This was an easy way to send an email from a Node.js application! </b> email sent with passion from Mouhcin Saber-GoMyCode.'
};

// 3. Send the email
mailInfo.sendMail(mailOptions, function(error, info){
    if (error) {
        console.log(error);
    } else {
        console.log('Email sent: ' + info.response);
    }
});
