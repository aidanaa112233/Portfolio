# Personal Portfolio Management System

## Name and Group
Name: [Your name]  
Group: [Your group]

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
Run the server and test all endpoints in Postman. Test both correct and incorrect data.

Add your Postman screenshots below:

### GET All Profiles
[Add screenshot here]

### GET Profile by ID
[Add screenshot here]

### POST Profile
[Add screenshot here]

### PUT Profile
[Add screenshot here]

### DELETE Profile
[Add screenshot here]

### Invalid Request
[Add screenshot here]

## Summary
I created a simple backend application using Node.js and Express.js. I used MVC architecture, routes, controllers, a model, validation middleware and error handling. I tested the API endpoints using Postman.
