import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from '../data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_GRID_DIRECTIVES],
})
export class Home {
  protected readonly data = signal(DATA);

  protected readonly headerData = [
    { field: 'data1', value: 'データ1' },
    { field: 'data2', value: 'データ2' },
    { field: 'data3', value: 'データ3' },
    {
      field: 'data4',
      value: 'データ4',
      children: [
        {
          field: 'data5',
          value: 'データ5',
          children: [
            { field: 'data6', value: 'データ6' },
            { field: 'data7', value: 'データ7' },
          ],
        },
        {
          field: 'data8',
          value: 'データ8',
          children: [
            { field: 'data9', value: 'データ9' },
            { field: 'data10', value: 'データ10' },
          ],
        },
      ],
    },
  ];
}
