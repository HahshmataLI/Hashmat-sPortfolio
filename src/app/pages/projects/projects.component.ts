import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  projects = [
    {
      name: 'Islam Cloth - Cloth Shop Management Software',
      description:
        'Islam Cloth is a custom-built software solution designed to modernize and streamline the operations of a traditional cloth shop. This project was developed to address the challenges of manual inventory management, inefficient billing processes, and lack of customer insights in small to medium-sized retail businesses . The software provides a centralized platform for managing all aspects of the cloth shop, including inventory tracking, sales processing, customer relationship management, and detailed reporting. By automating repetitive tasks and providing real-time data insights, Islam Cloth empowers shop owners to make informed decisions, improve customer satisfaction, and grow their business.The project reflects my ability to understand client requirements, design user-friendly interfaces, and implement robust backend systems to deliver a practical and scalable solution. It also highlights my expertise in full-stack development, database management, and problem-solving in real-world scenarios.',
      image: 'assets/IslamCloth.jpeg',
      link: 'https://example.com/task-manager',
    },
    {
      name: 'Ausghan Exchange - Cross-Border Remittance Management App',
      description:
        'Ausghan Exchange is a robust and user-friendly currency exchange application designed to streamline cross-border remittances, particularly for users sending money from Australia to other countries. Developed as part of a collaborative team effort, this app simplifies the process of transferring funds, ensuring secure, fast, and cost-effective transactions for its users.As a key contributor to the project, I worked closely with the team to design and implement critical features, including real-time currency conversion, transaction tracking, and user authentication. The app also integrates with banking APIs to facilitate seamless transfers and provides users with detailed transaction histories and receipts.',
      image: 'assets/AELogo.jpeg.jpg',
      link: 'https://www.ausghanexchange.com.au/',
    },
    {
      name: 'Angel Food Company - Food Delivery and Management Platform',
      description:
        'Angel Food Company is a comprehensive food delivery and management platform designed to connect customers with high-quality, healthy meal options from local restaurants and food vendors. This project was developed to simplify the process of ordering, managing, and delivering food while promoting a focus on nutritious and delicious meals.As part of a collaborative team, I contributed to the design and development of key features, including a user- friendly interface for customers, a robust backend for restaurant management, and an efficient delivery tracking system.The platform also includes features like meal customization, real - time order tracking, and secure payment processing to enhance the user experience.',
      image: 'assets/bannerImg.jpg',
      link: 'https://www.angelfood.co.nz/',
    },
  ];
}
