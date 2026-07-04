import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Reservation } from '../reservations/reservation.entity';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('MAIL_HOST', 'smtp.gmail.com'),
      port: Number(this.configService.get<string>('MAIL_PORT', '587')),
      secure: false,
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASS'),
      },
    });
    //* Configuration du transporteur de messagerie pour l'envoi d'e-mails via SMTP. Utilise les variables d'environnement pour les paramètres de connexion. */
  }

  async sendReservationConfirmation(reservation: Reservation): Promise<void> {
    const from = this.configService.get<string>('MAIL_FROM', 'noreply@ambiance-culinaire.com');
    const adminTo = this.configService.get<string>('MAIL_TO', from);

    const dateFormatted = new Date(reservation.date).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const clientHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Confirmation de réservation</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
        <!-- Header -->
        <tr>
          <td style="background:#1c1917;padding:32px 40px;text-align:center;">
            <p style="color:#f59e0b;font-size:13px;letter-spacing:4px;margin:0 0 6px;text-transform:uppercase;">Ambiance</p>
            <h1 style="color:#fff;font-size:26px;margin:0;font-family:Georgia,serif;">Culinaire</h1>
            <p style="color:#d1d5db;font-size:13px;margin:8px 0 0;">Votre réservation est confirmée ✓</p>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:40px;">
            <p style="font-size:16px;color:#374151;margin:0 0 24px;">
              Bonjour <strong>${reservation.prenom} ${reservation.nom}</strong>,
            </p>
            <p style="font-size:15px;color:#6b7280;margin:0 0 24px;line-height:1.6;">
              Votre réservation au restaurant <strong style="color:#1c1917;">${reservation.restaurantNom}</strong>
              a bien été enregistrée. Voici le récapitulatif :
            </p>
            <!-- Card détails -->
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#fafaf9;border:1px solid #e7e5e4;border-radius:12px;overflow:hidden;margin-bottom:28px;">
              <tr>
                <td style="padding:20px 24px;border-bottom:1px solid #e7e5e4;">
                  <table width="100%"><tr>
                    <td style="color:#9ca3af;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Référence</td>
                    <td style="text-align:right;color:#1c1917;font-family:monospace;font-size:13px;font-weight:bold;">${reservation.id}</td>
                  </tr></table>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 24px;border-bottom:1px solid #e7e5e4;">
                  <table width="100%"><tr>
                    <td style="color:#9ca3af;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Restaurant</td>
                    <td style="text-align:right;color:#1c1917;font-weight:600;">${reservation.restaurantNom}</td>
                  </tr></table>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 24px;border-bottom:1px solid #e7e5e4;">
                  <table width="100%"><tr>
                    <td style="color:#9ca3af;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Date</td>
                    <td style="text-align:right;color:#1c1917;font-weight:600;">${dateFormatted}</td>
                  </tr></table>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 24px;border-bottom:1px solid #e7e5e4;">
                  <table width="100%"><tr>
                    <td style="color:#9ca3af;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Heure</td>
                    <td style="text-align:right;color:#1c1917;font-weight:600;">${reservation.heure}</td>
                  </tr></table>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 24px;">
                  <table width="100%"><tr>
                    <td style="color:#9ca3af;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Nombre de personnes</td>
                    <td style="text-align:right;color:#1c1917;font-weight:600;">${reservation.nombrePersonnes} personne(s)</td>
                  </tr></table>
                </td>
              </tr>
            </table>
            ${reservation.message ? `
            <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:16px 20px;margin-bottom:24px;">
              <p style="color:#92400e;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin:0 0 6px;">Note</p>
              <p style="color:#78350f;font-style:italic;margin:0;">"${reservation.message}"</p>
            </div>` : ''}
            <p style="font-size:14px;color:#6b7280;line-height:1.7;margin:0 0 24px;">
              Notre équipe a bien reçu votre demande. Statut actuel :
              <span style="background:#fef3c7;color:#92400e;padding:2px 10px;border-radius:20px;font-weight:600;font-size:12px;">En attente de confirmation</span>
            </p>
            <p style="font-size:14px;color:#6b7280;line-height:1.7;margin:0;">
              Vous recevrez une notification dès que votre réservation sera confirmée.
              Pour toute question, n'hésitez pas à nous contacter.
            </p>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="background:#fafaf9;border-top:1px solid #e7e5e4;padding:24px 40px;text-align:center;">
            <p style="color:#9ca3af;font-size:12px;margin:0;">© ${new Date().getFullYear()} Ambiance Culinaire — Tous droits réservés</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

    const adminHtml = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8" /></head>
<body style="font-family:Arial,sans-serif;background:#f4f4f5;padding:24px;">
  <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:32px;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
    <h2 style="color:#1c1917;font-size:20px;margin:0 0 16px;">🍽️ Nouvelle réservation reçue</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #f3f4f6;">Référence</td><td style="padding:8px 0;font-weight:600;border-bottom:1px solid #f3f4f6;font-family:monospace;">${reservation.id}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #f3f4f6;">Client</td><td style="padding:8px 0;font-weight:600;border-bottom:1px solid #f3f4f6;">${reservation.prenom} ${reservation.nom}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #f3f4f6;">Email</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;">${reservation.email}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #f3f4f6;">Téléphone</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;">${reservation.telephone}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #f3f4f6;">Restaurant</td><td style="padding:8px 0;font-weight:600;border-bottom:1px solid #f3f4f6;">${reservation.restaurantNom}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #f3f4f6;">Date</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;">${dateFormatted}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #f3f4f6;">Heure</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;">${reservation.heure}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;">Personnes</td><td style="padding:8px 0;">${reservation.nombrePersonnes}</td></tr>
      ${reservation.message ? `<tr><td style="padding:8px 0;color:#6b7280;">Message</td><td style="padding:8px 0;font-style:italic;">${reservation.message}</td></tr>` : ''}
    </table>
    <p style="margin:20px 0 0;font-size:12px;color:#9ca3af;">Gérez cette réservation depuis le dashboard admin.</p>
  </div>
</body>
</html>`;

    // Envoi confirmation au client
    try {
      await this.transporter.sendMail({
        from: `"Ambiance Culinaire" <${from}>`,
        to: reservation.email,
        subject: `✅ Confirmation de réservation — ${reservation.restaurantNom}`,
        html: clientHtml,
      });
      this.logger.log(`Confirmation envoyée au client : ${reservation.email}`);
    } catch (err) {
      this.logger.error(`Erreur envoi mail client : ${String(err)}`);
    }

    // Notification à l'admin
    try {
      await this.transporter.sendMail({
        from: `"Ambiance Culinaire" <${from}>`,
        to: adminTo,
        subject: `🆕 Nouvelle réservation — ${reservation.prenom} ${reservation.nom} @ ${reservation.restaurantNom}`,
        html: adminHtml,
      });
      this.logger.log(`Notification admin envoyée à : ${adminTo}`);
    } catch (err) {
      this.logger.error(`Erreur envoi mail admin : ${String(err)}`);
    }
  }
}
