
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Reset</title>
</head>

<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:Arial,sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
        <tr>
            <td align="center">

                <table width="600" cellpadding="0" cellspacing="0"
                       style="background:#ffffff;border-radius:14px;
                              overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">

                    <!-- Header -->
                    <tr>
                        <td align="center"
                            style="background:linear-gradient(135deg,#0f172a,#1e3a8a);
                                   padding:35px 20px;">

                            <img src="https://nu.edu.af/sites/default/files/2022-07/edited_update_nu_logo.png"
                                 alt="Nangarhar University"
                                 width="90"
                                 style="display:block;margin-bottom:15px;">

                            <h1 style="color:#ffffff;
                                       margin:0;
                                       font-size:28px;
                                       font-weight:bold;">
                                Password Reset
                            </h1>

                            <p style="color:#dbeafe;
                                      margin-top:10px;
                                      font-size:15px;">
                                Nangarhar University - Computer Science Faculty
                            </p>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:40px 35px;color:#334155;">

                            <h2 style="margin-top:0;color:#0f172a;">
                                Hello,
                            </h2>

                            <p style="font-size:16px;line-height:1.8;">
                                We received a request to reset your account password.
                                Click the button below to create a new password.
                            </p>

                            <!-- Button -->
                            <table cellpadding="0" cellspacing="0" width="100%" style="margin:35px 0;">
                                <tr>
                                    <td align="center">

                                        <a href="{{ $resetLink }}"
                                           style="background:linear-gradient(135deg,#2563eb,#1d4ed8);
                                                  color:#ffffff;
                                                  text-decoration:none;
                                                  padding:16px 34px;
                                                  border-radius:8px;
                                                  display:inline-block;
                                                  font-size:16px;
                                                  font-weight:bold;
                                                  box-shadow:0 4px 12px rgba(37,99,235,0.3);">
                                            Reset Password
                                        </a>

                                    </td>
                                </tr>
                            </table>

                            <p style="font-size:15px;line-height:1.7;color:#64748b;">
                                If you did not request a password reset, you can safely ignore this email.
                            </p>

                            <p style="font-size:15px;line-height:1.7;color:#64748b;">
                                This password reset link may expire for security reasons.
                            </p>

                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td align="center"
                            style="background:#f8fafc;
                                   padding:25px;
                                   border-top:1px solid #e2e8f0;">

                            <p style="margin:0;
                                      font-size:14px;
                                      color:#64748b;">
                                © {{ date('Y') }} Nangarhar University - Computer Science Faculty

                            </p>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>
</html>
```
