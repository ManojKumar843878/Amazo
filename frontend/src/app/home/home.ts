import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Api } from '../api';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  products: any[] = [
    {
      "_id": {
        "$oid": "69612658d15f5c62bb79d74b"
      },
      "name": "OPPO F21s Pro 5G",
      "price": 245.67,
      "description": "OPPO F21s Pro 5G is a powerful device with a RAM extension feature, that offers brilliant operational speed to users.",
      "ratings": 4.5,
      "images": [
        {
          "image": "/images/products/1.jpg"
        },
        {
          "image": "/images/products/2.jpg"
        }
      ],
      "category": "Mobile Phones",
      "seller": "Amazon",
      "stock": 12
    },
    {
      "_id": {
        "$oid": "69612658d15f5c62bb79d74c"
      },
      "name": "WRISTIO HD, Bluetooth Calling Smart Watch",
      "price": 150.32,
      "description": "Minix watches are exclusively designed to fulfill the advanced tech needs of today’s generation.",
      "ratings": 3.5,
      "images": [
        {
          "image": "/images/products/2.jpg"
        }
      ],
      "category": "Accessories",
      "seller": "Flipkart",
      "stock": 6
    },
    {
      "_id": {
        "$oid": "69612658d15f5c62bb79d74d"
      },
      "name": "Dell Inspiron 3511 Laptop",
      "price": 440.57,
      "description": "Dell Inspiron 3511 11th Generation Intel Core i5-1135G7 Processor (8MB Cache, up to 4.2 GHz);Operating System: Windows 10 Home Single Language, English",
      "ratings": 2,
      "images": [
        {
          "image": "/images/products/3.jpg"
        }
      ],
      "category": "Laptops",
      "seller": "Ebay",
      "stock": 5
    },
    {
      "_id": {
        "$oid": "69612658d15f5c62bb79d750"
      },
      "name": "PTron Newly Launched Tangent Sports, 60Hrs Playtime",
      "price": 15.46,
      "description": "Gigantic 60 + Hours of music playtime on a single charge; BT5.2 Wireless headphones with ENC (Environmental Noise Cancellation) Technology to enhance your voice quality over the voice calls",
      "ratings": 5,
      "images": [
        {
          "image": "/images/products/6.jpg"
        }
      ],
      "category": "Headphones",
      "seller": "Amazon",
      "stock": 4
    },
    {
      "_id": {
        "$oid": "69612658d15f5c62bb79d751"
      },
      "name": "Campus Men's Maxico Running Shoes",
      "price": 10.12,
      "description": "The high raised back cover with extra padding.",
      "ratings": 3,
      "images": [
        {
          "image": "/images/products/7.jpg"
        }
      ],
      "category": "Sports",
      "seller": "Ebay",
      "stock": 6
    }, {
      "_id": {
        "$oid": "70612658d15f5c62bb79e001"
      },
      "name": "iPhone 15 Pro Max",
      "price": 1199,
      "description": "Titanium design with A17 Pro chip and 5x Telephoto camera.",
      "ratings": 4.9,
      "images": [
        {
          "image": "/images/products/101.jpg"
        }
      ],
      "category": "Smartphones",
      "seller": "Apple",
      "stock": 12
    }
  ];
  constructor(private apiService: Api,
    private cdr: ChangeDetectorRef) { } // 👈 IMPORTANT) { }
  /*  ngOnInit(): void {
      this.apiService.getProducts()
      this.apiService.currentProducts.subscribe((data:any) => {
       this.products = data ?? [];
      })
   }*/

  ngOnInit(): void {
    console.log('HOME INIT');

    this.apiService.getProducts().subscribe({
      next: (res: any) => {
        console.log('API RESPONSE', res);

       // this.products = res.products || [];
        console.log('PRODUCTS ARRAY', this.products);

        this.cdr.detectChanges(); // 👈 FORCE UI UPDATE
      },
      error: (err) => {
        console.error('API ERROR', err);
      }
    });
  }


  /*products = [{
      "_id": {
        "$oid": "69612658d15f5c62bb79d74b"
      },
      "name": "OPPO F21s Pro 5G",
      "price": 245.67,
      "description": "OPPO F21s Pro 5G is a powerful device with a RAM extension feature, that offers brilliant operational speed to users.",
      "ratings": 4.5,
      "images": [
        {
          "image": "/images/products/1.jpg"
        },
        {
          "image": "/images/products/2.jpg"
        }
      ],
      "category": "Mobile Phones",
      "seller": "Amazon",
      "stock": 15
    }, {
      "_id": {
        "$oid": "69612658d15f5c62bb79d74c"
      },
      "name": "WRISTIO HD, Bluetooth Calling Smart Watch",
      "price": 150.32,
      "description": "Minix watches are exclusively designed to fulfill the advanced tech needs of today’s generation.",
      "ratings": 3.5,
      "images": [
        {
          "image": "/images/products/2.jpg"
        }
      ],
      "category": "Accessories",
      "seller": "Flipkart",
      "stock": 9
    }]*/





}
