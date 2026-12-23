# FSAD lab programs

Use **one terminal per lab**. Follow the MongoDB shell steps for [Lab 7](lab-7/Program-7-Steps.txt) and [Lab 8](lab-8/Program-8-Steps.txt). The other labs use npm. The web apps use different ports, so you can keep several open together.

## First run on Ubuntu or macOS

Install Git to clone the repository. Labs 7 and 8 need a running MongoDB server and `mongosh`. For the other labs, use Node.js 22 with npm. Lab 10 requires Node.js 20 or newer.

```bash
cd ~
git clone https://github.com/cyrus450/fsad-lab.git
cd fsad-lab/lab-3
npm install
npm start
```

Open [Lab 3](http://127.0.0.1:3003/) in your browser. Keep the terminal open while using the app. Press **Ctrl+C** to stop it.

## Running another lab

For Labs 1–6, 9 and 10, change the number in the folder name. Run `npm install` the first time you use each lab and after dependency changes. Later, just run `npm start` inside that lab. There is no extra runner to download.

| Lab folder | Program | What to open or expect |
| --- | --- | --- |
| `lab-1` | Express book API | [Books](http://127.0.0.1:3001/) returns three sample books as JSON. |
| `lab-2` | Student form | [Form](http://127.0.0.1:3002/) supports both GET and POST. |
| `lab-3` | React résumé | [Résumé](http://127.0.0.1:3003/) shows personal information and education. |
| `lab-4` | Student table | [Student list](http://127.0.0.1:3004/) loads two sample students after five seconds. You can add your own rows. |
| `lab-5` | Registration form | [Register](http://127.0.0.1:3005/) shows validation errors and a success alert for valid input. Use sample data. |
| `lab-6` | React, Axios and Express | [Inventory](http://127.0.0.1:3006/) lists products and adds items. [API](http://127.0.0.1:3006/api) returns the data. |
| `lab-7` | [MongoDB selectors](lab-7/Program-7-Steps.txt) | Run `mongosh Company < Program-7-mongosh.txt` once inside the folder. |
| `lab-8` | [MongoDB text search](lab-8/Program-8-Steps.txt) | Run `mongosh fsad_lab_8 < Program-8-mongosh.txt` once inside the folder. |
| `lab-9` | Employee CRUD | [REST](http://127.0.0.1:3009/) and [GraphQL](http://127.0.0.1:3019/) start together. |
| `lab-10` | React Router | [Home](http://127.0.0.1:3010/), [About](http://127.0.0.1:3010/about) and [Contact](http://127.0.0.1:3010/contact) support direct links. |

### Labs 3, 4 and 5 in three terminals

**Terminal 1**

```bash
cd ~/fsad-lab/lab-3
npm install
npm start
```

**Terminal 2**

```bash
cd ~/fsad-lab/lab-4
npm install
npm start
```

**Terminal 3**

```bash
cd ~/fsad-lab/lab-5
npm install
npm start
```

### Book API examples

Keep Lab 1 running. Use a second terminal for these optional requests.

```bash
curl http://127.0.0.1:3001/
curl -X POST http://127.0.0.1:3001/ -H 'Content-Type: application/json' -d '{"id":4,"title":"Book 4","author":"Author 4"}'
curl -X PUT http://127.0.0.1:3001/4 -H 'Content-Type: application/json' -d '{"title":"Updated book"}'
curl -X DELETE http://127.0.0.1:3001/4
```

### MongoDB for Labs 7 and 8

Use a local MongoDB server on port 27017. If the Ubuntu service is installed and stopped, start it with `sudo systemctl start mongod`.

**Lab 7** uses [five sample employees and six queries](lab-7/Program-7-mongosh.txt). Run the file once. To repeat a query, open `mongosh Company` and paste only the desired `find` block.

**Lab 8** uses [three shell commands](lab-8/Program-8-mongosh.txt). Run the file once. For repeat searches, open `mongosh fsad_lab_8` and paste just the `aggregate` block to avoid duplicate products.

### Inventory and employee apps

Run commands from the **outer** lab directory. For Lab 9 use `npm run rest` or `npm run graphql` if you want just one version. The two employee lists are independent. API paths are [REST employees](http://127.0.0.1:3009/employees) and [GraphQL](http://127.0.0.1:3019/graphql). Lab 1, 6 and 9 data resets when you restart the server. Refreshing the browser clears locally added rows in Lab 4.

## Updating an existing clone

Check `git remote -v` first. If the clone points to `cyrus450/fsad-lab`, run `git pull --ff-only` from its root. If a different repository already uses the folder name, clone into a separate directory with `git clone https://github.com/cyrus450/fsad-lab.git fsad-ready` and use `~/fsad-ready` in the commands above.

This repository intentionally has no `.gitignore`. The source, npm manifests and lockfiles belong in Git. Stage only the files you changed to keep `node_modules`, build output and personal files out of commits.

Original lab examples from [SlingggShottt/fsad-lab](https://github.com/SlingggShottt/fsad-lab/tree/a3f34fd4057a3c3672a68cdd13d1af613d33211e).
