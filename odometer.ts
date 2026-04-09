import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-odometer',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './odometer.html',
  styleUrl: './odometer.scss',
})
export class OdometerComponent implements OnChanges {
  @Input() value: number = 0;
  @Input() minDigits: number = 1;

  digits: number[] = [];
  readonly numberSequence = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) {
      const strValue = Math.floor(this.value).toString().padStart(this.minDigits, '0');
      this.digits = strValue.split('').map(Number);
    }
  }

  trackByIndex(index: number): number {
    return index;
  }

  /** Translate up by N em units to reveal the correct digit (0 = top of strip). */
  getTransform(digit: number): string {
    return `translateY(-${digit}em)`;
  }
}
