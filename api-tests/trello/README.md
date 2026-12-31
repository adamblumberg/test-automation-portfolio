# Trello API workflow

A Postman collection that follows one board from creation to deletion through the [Trello API](https://developer.atlassian.com/cloud/trello/rest/).

## What it checks

1. A new board is open and private.
2. The TODO and DONE lists have the right names and belong to that board.
3. A new card starts in TODO and moves to DONE.
4. After the board is deleted, asking for it returns a 404.

The steps depend on each other, so they run in order.

## Run it

1. Get an API key and token by following Trello's [API introduction](https://developer.atlassian.com/cloud/trello/guides/rest-api/api-introduction/).
2. Set them as environment variables. Don't save them in a file in this repository.

   PowerShell:

   ```powershell
   $env:TRELLO_KEY = "your key"
   $env:TRELLO_TOKEN = "your token"
   ```

   macOS or Linux:

   ```bash
   export TRELLO_KEY="your key"
   export TRELLO_TOKEN="your token"
   ```

3. From the top folder of the repository, run `npm install` once, then `npm run test:trello`.

The run creates one private board in your account and deletes it at the end. If a run stops early, you may need to delete the board yourself. Its name starts with "Test Board to delete".

## Results

Results appear in the terminal and in `reports/trello.xml`. The command exits with an error if any check fails.
