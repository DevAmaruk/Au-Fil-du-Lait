import { Component, inject, OnInit, signal } from '@angular/core';
import { BottleService } from '../../bottle/service/bottle-service';
import { IBottle } from '../../bottle/interface/i-bottle';

@Component({
  imports: [],
  selector: 'app-today',
  styleUrl: './today.scss',
  templateUrl: './today.html',
})
export class Today implements OnInit {
  bottleService = inject(BottleService);

  protected listBottles = signal<IBottle[]>([]);

  public selectedDate = signal<Date>(new Date());

  async ngOnInit() {
    this.listBottles.set(await this.bottleService.readBottles(this.selectedDate()));
  }
}
