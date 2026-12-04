# What is http Server ?

## What is Protocol ?

- It is some guidelines or set of rules.

## What is HTTP ?

- A protocol that is defined for machines to communicate.

- Specially for websites, it is the most common way for your website's frontend to talk to it's backend.

- HTTP stands for HyperText Transfer Protocol.

- Websites uses http protocol to talk to backends.

- Frontends and backends uses http protocol to talk to each other.

## What is Frontend ?

- The user interface of the website is called frontend.

## What is Backend ?

- The code that runs on the backend.

- It is the business logic.

## What is FullStack ?

- It is the combination of frontend and backend.

## Technologies to write Frontend code

1. HTML
2. CSS
3. JavaScript
4. Frontend Framework (React.js, Vue.js, Angular.js etc)

## Technologies to write Backend code

- For writing backend code, we can use a lot of different languages like Node.js, Go, Rust, Java, Kotlin etc.

## How do Frontends talk to Backends

- Internet is nothing but bunch of computers that are connected with each other via wires.

- Some code that follows the HTTP Protocol and is able to communicate with clients (browsers/mobile apps)

- Think of it to be similar to the call app in your phone which let's you communicate with your friends.

- http allows communication between frontends and backends.

## What is an http server ?

- A server that uses http protocol to communicate with the client or other servers.

- We can create http servers in Java, rust, go etc.

## HTTP Protocol

- In the end, it's the client throwing some information at a server.

- Server doing something with that information.

- Server responding back with the final result.

- Think of them as functions, where

1. Arguments are something that clients sends.
2. Rather than calling a function using it's name, the client uses a URL.
3. Rather than the function body, the server does something with the request.
4. Rather than the function returning a value, the server responds with some data.

- The client requests something to the server.The server process the request and returns something a response to the client.

## HTTP (Client Side)

### Things Client Need To Worry About When Sending A HTTP Request To A Server

- Things to know to send a request to a server.

1. Protocol (HTTP/HTTPS): http protcol is used for communication between client and the server.

- https protocol is more secure way to send request and response.

2. Address (URL/IP/PORT): We need the url of the server to make a request.

- The URL points to the IP address of the server.

3. Route: The route specifies the place in server where the request will hit.

4. Headers + Body + Query Params

- Headers provide data about request and response.

- Body contains the request data.

- Query params is a way to request something based on query.

5. Method (HTTP Method: POST, PUT, DELETE, PATCH): The methods are used to request data based on the requirements.

## HTTP (Server Side)

### Things Server Need To Worry About When Sending A Response

1. Response headers: it provides data about the response to the client.

2. Response body: it is the response body that contains the server response like HTML,CSS and JavaScript.

3. Status code: it provides how request was processed.

## What happens when we type url in google chrome and hit enter ? (Popular interview question)

- Things that happen in your browser after your fire this request (we will get to how to fire request to a backend server later)

1. Browser parses the URL.
2. Does a DNS Lookup (converts google.com to an IP address)
3. Establishes a connection to the IP (does handshake...)

## What is DNS Resolution ?

- URL's are just like contacts in your phone.

- In the end, they map to an IP.

- If you ever buy a URL of your own, you will need to point it to the IP of your server.

## What is IP address ?

- IP stands for Internet Protocol.

- It is the address of the computer on the internet.

- IP address are some bunch of numbers or hexadecimal values.

- Each and every server has a IP address.

## Why we map URL with the IP address ?

- IP address are bunch of numbers and difficult to remember.So, DNS maps the IP address with the url which is easier to remember.

## Things that happen on your server after the request is received

1. You get the inputs (route, body, headers)
2. You do some logic on the input, calculate the output
3. You return the output body, headers and status code

## What are the common methods that you can send to your Backend server ?

- There are many methods but below are the most common ones:

1. GET: to get the data from the server.
2. POST: to send some data to the server.
3. PUT: to update the data on the server.
4. DELETE: to delete the data on the server.

## What are the common status codes the backend responses with ?

1. 200 - Everything is ok
2. 404 - Page/route not found
3. 403 - Authentication issues
4. 505 - Internal server error

## Question at this point -

1. How do i create a HTTP server of my own ?
2. How do I expose it over the internet like chatgpt.com (deployment)
