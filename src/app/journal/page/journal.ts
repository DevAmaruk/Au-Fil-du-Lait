import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe, formatDate } from '@angular/common';
import { Biberon } from '../../biberon/service/biberon';
import { Timestamp } from 'firebase/firestore';
import { IBiberon } from '../../biberon/interface/i-biberon';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField, DatePipe],
  selector: 'app-journal',
  styleUrl: './journal.scss',
  templateUrl: './journal.html',
})
export class Journal implements OnInit {
  private biberonService = inject(Biberon);

  protected readonly biberonsSignal = signal<IBiberon[]>([]);

  ngOnInit() {
    this.displayBiberonsInfo();
  }

  //Formulaire pour l'ajout de biberon
  protected biberonModel = signal({
    date: formatDate(new Date(), 'yyyy-MM-dd', 'en-US'),
    time: '',
    amountMl: 0,
    hadStoolBefore: false,
    hadVitaminDBefore: false,
  });

  protected readonly biberonForm = form(this.biberonModel);

  //À Modifier
  protected async displayBiberonsInfo() {
    const biberons = await this.biberonService.getBiberons();
    this.biberonsSignal.set(biberons);
  }

  //À Modifier
  protected async addBiberonToJournal() {
    const { date, time } = this.biberonModel();
    if (!date || !time) return;
    const startedAt = Timestamp.fromDate(new Date(`${date}T${time}`));
    await this.biberonService.addBiberon({
      startedAt: startedAt,
      amountMl: this.biberonModel().amountMl,
      hadStoolBefore: this.biberonModel().hadStoolBefore,
      hadVitaminDBefore: this.biberonModel().hadVitaminDBefore,
    });
  }
}
