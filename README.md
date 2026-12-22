# FSAD lab programs

Use **one terminal per lab**. Each lab has its own npm project, including Labs 6, 9 and 10. The web apps use different ports, so you can keep several open together.

## First run on Ubuntu or macOS

Install Git and Node.js with npm. Node.js 22 is recommended for all ten programs. Lab 10 requires Node.js 20 or newer. Labs 7 and 8 also require a running MongoDB server.

```bash
cd ~
git clone https://github.com/cyrus450/fsad-lab.git
cd fsad-lab/lab-3
npm install
npm start
```

Open [Lab 3](http://127.0.0.1:3003/) in your browser. Keep the terminal open while using the app. Press **Ctrl+C** to stop it.

## Running another lab

Change the number in the folder name. Run `npm install` the first time you use each lab and after dependency changes. Later, just run `npm start` inside that lab. There is no extra runner to download.

| Lab folder | Program | What to open or expect |
| --- | --- | --- |
| `lab-1` | Express book API | [Books](http://127.0.0.1:3001/) returns three sample books as JSON. |
| `lab-2` | Student form | [Form](http://127.0.0.1:3002/) supports both GET and POST. |
| `lab-3` | React résumé | [Résumé](http://127.0.0.1:3003/) shows personal information and education. |
| `lab-4` | Student table | [Student list](http://127.0.0.1:3004/) loads two sample students after five seconds. You can add your own rows. |
| `lab-5` | Registration form | [Register](http://127.0.0.1:3005/) shows validation errors and a success alert for valid input. Use sample data. |
| `lab-6` | React, Axios and Express | [Inventory](http://127.0.0.1:3006/) lists products and adds items. [API](http://127.0.0.1:3006/api) returns the data. |
| `lab-7` | MongoDB selectors | Six employee query results appear in the terminal. |
| `lab-8` | MongoDB text search | Matching products and text scores appear in the terminal. |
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

Both scripts connect to `mongodb://127.0.0.1:27017` by default. If MongoDB is installed as an Ubuntu system service and stopped, start it with `sudo systemctl start mongod`. If you run a different MongoDB instance, set `MONGODB_URI` in your shell. Keep credentials out of Git.

The scripts use separate demo databases, `fsad_lab_7` and `fsad_lab_8`. They insert missing examples, display results, close the connection and exit. Repeated runs reuse the sample records. Lab 7 also includes the original shell examples in `prog.txt`.

### Inventory and employee apps

Run commands from the **outer** lab directory. For Lab 9 use `npm run rest` or `npm run graphql` if you want just one version. The two employee lists are independent. API paths are [REST employees](http://127.0.0.1:3009/employees) and [GraphQL](http://127.0.0.1:3019/graphql). Lab 1, 6 and 9 data resets when you restart the server. Refreshing the browser clears locally added rows in Lab 4.

## Updating an existing clone

Check `git remote -v` first. If the clone points to `cyrus450/fsad-lab`, run `git pull --ff-only` from its root. If a different repository already uses the folder name, clone into a separate directory with `git clone https://github.com/cyrus450/fsad-lab.git fsad-ready` and use `~/fsad-ready` in the commands above.

This repository intentionally has no `.gitignore`. The source, npm manifests and lockfiles belong in Git. Stage only the files you changed to keep `node_modules`, build output and personal files out of commits.

Original lab examples from [SlingggShottt/fsad-lab](https://github.com/SlingggShottt/fsad-lab/tree/a3f34fd4057a3c3672a68cdd13d1af613d33211e).
