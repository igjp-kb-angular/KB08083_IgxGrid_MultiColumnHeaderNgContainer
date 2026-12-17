import { Component, OnInit, ViewChild } from '@angular/core';
import { IgxGridComponent } from 'igniteui-angular';
import { DATA } from './data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  @ViewChild("grid1", { read: IgxGridComponent, static: true })
  public grid1: IgxGridComponent;

  public data: any[];

  public headerData = [
    {
      field: 'data1',
      value: 'データ1',
    },
    {
      field: 'data2',
      value: 'データ2'
    },
    {
      field: 'data3',
      value: 'データ3'
    },
    {
      field: 'data4',
      value: 'データ4',
      children: [
        {
          field: 'data5',
          value: 'データ5',
          children: [
            {
              field: 'data6',
              value: 'データ6',
            },
            {
              field: 'data7',
              value: 'データ7',
            }
          ]
        },
        {
          field: 'data8',
          value: 'データ8',
          children: [
            {
              field: 'data9',
              value: 'データ9',
            },
            {
              field: 'data10',
              value: 'データ10',
            }
          ]
        }
      ]
    }
  ];
  
  ngOnInit(): void {
    this.data = DATA;
  }
}
