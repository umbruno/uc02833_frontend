import { Component } from '@angular/core';
import { DateTime } from 'luxon';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  localDate = DateTime.now().toFormat('dd-MM-yyyy') /*localDate: string = DateTime.now().toFormat('dd-MM-yyyy')*/
  localDate2 = DateTime.now() /*localDate2: DateTime<true> = DateTime.now()*/
  localDate3 = DateTime.now().toFormat('dd-MM-yyyy HH:mm:ss')
}
