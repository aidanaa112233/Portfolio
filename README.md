# Personal Portfolio Management System

## Name and Group
Name: Tumenbay Aidana  
Group: SE-2511

## Description
This project is a backend application made with Node.js and Express.js. It manages personal profile information.

## Project Setup
1. Install Node.js.
2. Open the project folder in the terminal.
3. Run `npm install`.
4. Run `npm start`.
5. The server runs at `http://localhost:3000`.

## MVC Structure
- `models/` stores and manages profile data.
- `controllers/` contains the functions that process requests.
- `routes/` contains the API routes.
- `middleware/` checks profile data before creating or updating it.
- `app.js` starts the server and handles errors.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles/:id` | Get one profile |
| POST | `/api/profiles` | Create a profile |
| PUT | `/api/profiles/:id` | Update a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## Example JSON for POST and PUT
```json
{
  "name": "Aruzhan",
  "email": "aruzhan@gmail.com",
  "professionalTitle": "Web Developer",
  "biography": "I am a student."
}
```

## Postman Testing

### GET All Profiles
![alt text](image.png)

### GET Profile by ID
![alt text](image-1.png)

### POST Profile
![alt text](image-2.png)

### PUT Profile
![alt text](image-3.png)

### DELETE Profile
![alt text](image-4.png)

### Invalid Request
![alt text](image-5.png)

## Summary
I created a simple backend application using Node.js and Express.js. I used MVC architecture, routes, controllers, a model, validation middleware and error handling. I tested the API endpoints using Postman.
