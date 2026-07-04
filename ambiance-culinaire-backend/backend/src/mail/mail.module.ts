import { Module } from '@nestjs/common';
import { MailService } from './mail.service';

//* Module de messagerie pour l'envoi d'e-mails. Fournit le service MailService pour gérer les opérations liées aux e-mails. */ 

@Module({
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
