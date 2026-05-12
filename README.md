# Express JS Centralized Error Handling
Instead of manual try/catch, this uses a centralized function.

## Preview
![Apixer Preview](preview.png)

## Steps:
1. Clone this repository: `git clone https://github.com/khianvictorycalderon/express-js-centralized-error-handling.git`
2. Go to your postgresql admin and create a table by running:
    ```sql
    CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        first_name VARCHAR(200) NOT NULL,
        last_name VARCHAR(200) NOT NULL,
        age INT
    );

    INSERT INTO users (first_name, last_name, age) VALUES
    ('John', 'Doe', 25),
    ('Maria', 'Santos', 22),
    ('James', 'Reyes', 30),
    ('Anna', 'Cruz', 19),
    ('Michael', 'Garcia', 28),
    ('Sophia', 'Lopez', 24),
    ('Daniel', 'Fernandez', 27);
    ```
3. Create an `.env` file that contains:
    ```env
    DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
    ```
    *NOTE: Replace with actual data or credentials*
4. Run `npm install` to install necessary packages.
5. Run `npm run dev` to test your backend.

---

## Dependencies & Configuration
The following is a list of installed dependencies and configuration settings used in this project.
You don’t need to install anything manually, as all dependencies are already managed through `package.json`.
This section is provided for reference only, to give you insight into how the project was set up.

## Dependencies
- `npm install express cors pg`
- `npm install nodemon --save-dev`

## Configuration
- Updated `package.json`:
    ```json
    "scripts": {
        "dev": "nodemon ./api/index.js"
    }
    ```