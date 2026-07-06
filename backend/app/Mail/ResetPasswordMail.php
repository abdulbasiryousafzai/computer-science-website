<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ResetPasswordMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public string $resetLink
    ) {
    }

    public function build(): self
    {
        return $this->subject('Reset your password')
            ->view('emails.reset-password')
            ->with([
                'resetLink' => $this->resetLink,
            ]);
    }
}

