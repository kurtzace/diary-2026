# Snowflake
Snowflake Cloud Datawarehouse-Fast Track  Ashish Khaitan Udemy

## Data warehousing and ETL

### ETL and ELT

- **ETL** means **Extract, Transform, Load**. Its purpose is to move data from operational source systems into a data warehouse.
- **Extract** reads data from source systems.
- **Transform** reshapes or renames data to match the destination format. For example, one source may call fields `Customer Name` and `Customer Id`, while another uses `Cust Name` and `Cust Id`.
- **Load** writes the resulting data into the destination warehouse.
- ETL may run on a schedule or in response to events, depending on the implementation.
- **ELT** means **Extract, Load, Transform**. It loads raw or lightly processed data first and performs transformations in the target platform. The slides present ELT as a pattern well suited to Snowflake and modern warehouses.

### OLTP and OLAP

- **OLTP** systems support operational transactions, usually many small reads and writes against current records.
- **OLAP** systems support analytical queries over larger collections of historical or integrated data.
- Warehouse design and data modeling should reflect whether the workload is operational or analytical.

### Data warehouse design reading list

- Dimensional modeling.
- Bill Inmon and Ralph Kimball: data-warehouse approaches and architecture.
- OLAP versus OLTP.
- ETL versus ELT.
- Incremental load versus full load.

## Distributed computing foundations

### Shared-disk architecture

In a shared-disk distributed architecture, multiple compute/cluster nodes can access the same network disk. Centralized data management is straightforward because data resides in one shared location. Shared storage bandwidth can limit scaling, and concurrent disk I/O and locking may affect performance.

### Shared-nothing architecture

In a shared-nothing architecture, nodes have their own local data. Distributing and managing data across nodes is more complex, but nodes can scale out broadly and can process data locally, which can improve performance.

## Snowflake architecture

Snowflake is described in the slides as a hybrid of shared-disk and shared-nothing architectures: data is centrally stored and shared, while compute is provided by independently scalable virtual warehouses.

### Three layers

1. **Data storage** — durable table data is held in cloud storage. The slides use Amazon S3 as the example. Query results and metadata are also managed as part of the platform.
2. **Compute** — virtual warehouses are elastic compute clusters that execute queries. A warehouse can use local cache while processing data.
3. **Cloud services** — the coordination and management layer, responsible for authentication and access control, metadata, infrastructure management, query optimization, transaction management, and security.

This arrangement aims to combine centralized data management with independent compute scaling. Multiple warehouses can work against the same data without each owning a separate copy of the tables.

### Cloud storage notes from the slides

- Cloud object storage (shown as S3) provides high availability and durability.
- The slides call out higher latency and variable performance as trade-offs compared with local storage.
- Object storage is commonly accessed through APIs such as PUT, GET, and DELETE; reads can request ranges/parts of objects. Object files are generally replaced or deleted rather than appended in place.
- Snowflake’s managed storage abstracts these details from normal SQL users.

### Micro-partitions and columnar storage

- Snowflake tables are stored in compressed, column-oriented micro-partitions. A table is logically presented as rows, but its physical data is organized into column values within micro-partitions.
- Micro-partition metadata records information such as column value ranges (minimum and maximum), distinct-value counts, and the location/offset of column data.
- When a query filters on a column, Snowflake can compare the predicate to micro-partition metadata and skip partitions that cannot contain matching rows. This is **partition pruning**.
- The slide example shows a table split into row ranges across micro-partitions, with each column stored separately in each partition. A matching date/state/category predicate can eliminate irrelevant partitions before scanning their data.
- Good pruning depends on useful metadata and data organization. Avoid assuming a traditional user-managed index is required; Snowflake relies heavily on micro-partition metadata and pruning.

## Virtual warehouses

A virtual warehouse is Snowflake compute used to execute SQL (and, depending on configuration, other supported workloads). It is a principal performance and compute-cost component. Select a warehouse based on data volume, transformations, concurrency, latency expectations, and whether work is interactive or batch.

### Warehouse properties and behavior

- **Type:** Standard or Snowpark-optimized, depending on workload requirements. Snowpark-optimized warehouses target memory-intensive Snowpark workloads.
- **Size:** controls the compute capacity available to a warehouse. Larger sizes can process work faster or handle heavier queries, at higher credit consumption while running.
- **Auto-resume:** starts a suspended warehouse when a statement requiring it is submitted.
- **Auto-suspend:** suspends an idle warehouse after a configured interval, reducing compute consumption when it is not in use.
- **Scaling mode / multi-cluster:** can add clusters to handle concurrency. Multi-cluster behavior addresses concurrent demand; resizing a warehouse changes the capacity available to its cluster(s).
- **Query acceleration:** can add flexible compute resources to accelerate eligible queries.
- Warehouses can be created through the web interface or SQL, and privileges can be granted to roles/users.

The course screenshot’s size table lists this illustrative credit scale (credits/hour): X-Small 1, Small 2, Medium 4, Large 8, X-Large 16, 2X-Large 32, 3X-Large 64, 4X-Large 128, and 5X-Large 256. Rates and available sizes depend on warehouse type and current Snowflake offerings; treat the screenshot values as study material, not a current quote.

Example warehouse DDL based on the screenshot (review options for your account before use):

```sql
CREATE WAREHOUSE DEMO_WH
  WAREHOUSE_SIZE = 'XSMALL'
  AUTO_RESUME = TRUE
  AUTO_SUSPEND = 30
  WAREHOUSE_TYPE = 'STANDARD'
  MIN_CLUSTER_COUNT = 1
  MAX_CLUSTER_COUNT = 1;
```

### Warehouse-local cache

- A running warehouse can cache data locally. Repeated work may benefit when the needed data remains in cache.
- The query optimizer and execution plan influence how compute is assigned and how data is accessed.
- The slides describe **lazy loading** for newly added nodes: data is not immediately reshuffled. Cache contents are replaced over time (the slide mentions an LRU policy), avoiding an expensive immediate redistribution and helping availability/performance.
- Suspending a warehouse discards its local cache; resuming it starts compute again and the cache must be warmed as queries run.

### Execution engine

The slides describe Snowflake’s proprietary SQL execution engine as:

- **Columnar**, suited to analytical workloads that often read only a subset of columns.
- **Vectorized**, processing batches of values through an execution pipeline.
- **Push-based**, where relational operators pass results to downstream operators, supporting efficient pipelines and cache use.

## Query lifecycle and transactions

### Query management

Cloud services handle early query-lifecycle work such as parsing, resolving objects, checking access, and optimizing the execution plan. The slides describe a cost-based optimizer that evaluates a plan and sends it to worker nodes. Snowflake can defer some choices until execution and does not depend on conventional indexes for its core pruning strategy. Cloud services also monitor queries, collect performance counters, detect failures, and retain statistics useful for auditing and performance analysis.

### Concurrency and snapshot isolation

- The slides describe ACID transaction behavior using **snapshot isolation**.
- A transaction’s reads see a consistent database snapshot from when the transaction began.
- Snapshot isolation is built using a multi-version concurrency control (MVCC) approach: versions of changed database objects are retained for some period so concurrent work can continue against a consistent view.

## Time Travel

Snowflake Time Travel provides access to historical data and object states within the configured retention period. It can be used to:

1. Restore data-related objects after accidental changes or drops.
2. Duplicate or back up data from a point in the past.
3. Analyze data usage or manipulation over a specified time period.

Time-based queries use `AT` or `BEFORE` to select a historical point. For example:

```sql
-- Query table state at a specific timestamp
SELECT *
FROM TRAININGDB.SALES.CUSTOMER
  AT (TIMESTAMP => '2026-12-20 10:00:00'::TIMESTAMP);

-- Query table state immediately before a statement
SELECT *
FROM TRAININGDB.SALES.CUSTOMER
  BEFORE (STATEMENT => '<query_id>');
```

If a dropped table is still within its retention period, it can be restored with `UNDROP`:

```sql
UNDROP TABLE TRAININGDB.SALES.CUSTOMER;
```

Retention periods are configured at supported object/account levels and depend on the Snowflake edition and object settings. Confirm the applicable retention window before relying on historical data; data outside that window is no longer available through Time Travel.

## Stages and loading files

A **stage** is a location for files that will be loaded into Snowflake tables or otherwise accessed by Snowflake data-loading/unloading operations.

### Stage categories in the course notes

- **User stage:** associated with a user and useful when one user needs to access files and load them into multiple tables.
- **Table stage:** associated with a table and useful when multiple users need to load files into that one table.
- **Internal named stage:** a named database object with flexible loading and object-level access control. Internal stages are Snowflake-managed.
- **External stage:** references an external location such as Amazon S3 or Azure Blob Storage. The course UI example shows a stage configured with a cloud URL and credentials; use secure integrations/credential practices rather than placing secrets in scripts or notes.

### Loading an S3 staged file with `COPY INTO`

The worksheet example loads a CSV from a named stage into the Rfam `FAMILY` table:

```sql
COPY INTO "TRAININGDB"."RFAM"."FAMILY"
FROM @SNOWFLAKE_STAGE/familyoutput.csv;
```

Here, `SNOWFLAKE_STAGE` is the stage object and `familyoutput.csv` is the staged file path. Configure the stage to reference the intended S3 location (or other backing location) and grant the executing role access. If the file is not in the table’s default file format, specify an explicit compatible format, for example `FILE_FORMAT = (FORMAT_NAME = 'TRAININGDB.RFAM.CSV_FILE')`. Confirm the CSV column order and types match the target table before loading.

The screenshots show Snowflake UI paths for loading data into a table, loading files into a stage, and browsing stage/file-format objects. A typical staged-file workflow is:

1. Define the target table and column types.
2. Define or choose a file format that matches the input files.
3. Put files in an internal or external stage.
4. Inspect staged files and, where useful, preview/query them.
5. Load into the target table with `COPY INTO` and validate row counts and values.

Example pattern (replace object names and file-format options to match the data):

```sql
-- Inspect staged files
LIST @my_stage;

-- Preview a staged CSV using a named file format
SELECT $1, $2, $3
FROM @my_stage/customer_data.csv
  (FILE_FORMAT => 'my_csv_format');

-- Load the staged CSV into a target table
COPY INTO my_database.my_schema.customer
FROM @my_stage/customer_data.csv
FILE_FORMAT = (FORMAT_NAME = 'my_csv_format');
```

### Other data-loading options

The course lists several ways to bring data into Snowflake:

- Upload files through an AWS S3 stage, then load them with the `COPY INTO` command.
- Use an ETL tool available through Snowflake Partner Connect.
- Use open-source orchestration/integration tools such as Apache Airflow.
- Use Snowpipe for continuous or event-driven ingestion, with Amazon SNS notifications configured when appropriate.
- Use the Snowflake SQL/API interfaces.
- Use a Snowflake driver from a custom application (Node.js, Python, Go, and others).

### Snowpipe

Snowpipe loads staged files as they become available, enabling continuous ingestion without manually running a batch `COPY INTO` for each arrival. A **pipe** is a named Snowflake object that contains the `COPY INTO` statement Snowpipe executes.

#### Auto-ingest pipe example

This worksheet example loads CSV files from the `SNOWFLAKE_STAGE/Snowpipes` stage path into `TRAININGDB.SALES.CUSTOMER`:

```sql
CREATE OR REPLACE PIPE TRAININGDB.SALES.MYPIPE
  AUTO_INGEST = TRUE
AS
  COPY INTO TRAININGDB.SALES.CUSTOMER
  FROM @SNOWFLAKE_STAGE/Snowpipes
  FILE_FORMAT = (FORMAT_NAME = 'CSV_FILE');
```

The stage, target table, and named file format must already exist. `AUTO_INGEST = TRUE` also requires cloud event notifications to be configured to deliver new file events to Snowflake; the SQL statement by itself does not configure S3 or Azure notifications.

```sql
-- Inspect the pipe
SHOW PIPES LIKE 'MYPIPE' IN SCHEMA TRAININGDB.SALES;

-- Check recent files loaded into the target
SELECT *
FROM TABLE(INFORMATION_SCHEMA.COPY_HISTORY(
  TABLE_NAME => 'CUSTOMER',
  START_TIME => DATEADD('hour', -24, CURRENT_TIMESTAMP())
));
```

#### Debugging Snowpipe

Use the pipe status function to inspect Snowpipe configuration and ingestion errors. Then inspect the target table and recent load history:

```sql
-- Pipe state, notification channel, pending files, and recent error details
SELECT SYSTEM$PIPE_STATUS('TRAININGDB.SALES.MYPIPE');

-- Confirm whether rows have arrived
SELECT *
FROM TRAININGDB.SALES.CUSTOMER;

-- Review files Snowpipe attempted to load in the last hour
SELECT *
FROM TABLE(INFORMATION_SCHEMA.COPY_HISTORY(
  TABLE_NAME => 'CUSTOMER',
  START_TIME => DATEADD('hour', -1, CURRENT_TIMESTAMP())
));
```

If files are not loading, check that the pipe is running, the stage path and file format match the incoming files, the target table exists, the pipe owner role has required privileges, and cloud event notifications point to the pipe’s configured notification channel. `SYSTEM$PIPE_STATUS` returns a JSON string; inspect fields such as execution state, pending file count, and error details.

Ingestion can be automated with cloud event notifications or a REST endpoint, depending on the cloud provider and design:

- **AWS:** SQS queue notifications, commonly integrated with S3 event notifications and SNS where appropriate.
- **Azure:** Event Grid.
- **Any supported cloud:** Snowpipe REST API endpoint for clients that submit file notifications.

Plan file size and arrival frequency to use resources efficiently. The course slide describes Snowpipe as append-only: it adds newly arrived file data to the target and is not intended to update or delete existing rows. Design deduplication or correction handling separately when required, and check load history to monitor ingestion.

---

in s3 add notification event as sqs Queue of snowflake


## For a Python application, install the Snowflake Connector for Python with pip:

```bash
pip install snowflake-connector-python
pip install pymysql
pip install pandas
```

Then connect from Python using the connector package (supply credentials through a secure configuration mechanism):

```python
import snowflake.connector

conn = snowflake.connector.connect(
    user="<user>",
    password="<password>",
    account="<account_identifier>",
    warehouse="<warehouse>",
    database="<database>",
    schema="<schema>",
)
```

The package install command is for the Python connector; Node.js and Go applications use their respective Snowflake drivers.

The course screenshots show a CSV file format with comma-separated columns, newline-separated records, optional double-quote enclosure, a null marker, and a configurable number of header lines to skip. File formats are reusable named objects and can also be specified inline.

## Database objects and SQL concepts

### Constraints

The course lists `UNIQUE`, `PRIMARY KEY`, `FOREIGN KEY`, and `NOT NULL` constraints. It notes that Snowflake supports defining/maintaining these constraints, but (for standard tables) does not generally enforce `UNIQUE`, `PRIMARY KEY`, or `FOREIGN KEY`; `NOT NULL` is enforced. Do not rely on unenforced constraints to reject duplicate or orphaned data; validate those conditions in ingestion or transformation logic. Constraint behavior can differ for specialized table types, so check current Snowflake documentation for the table type in use.

### Sequences

- Sequences generate unique numeric values across sessions/statements and can supply values for keys or other columns that need unique identifiers.
- Generated values are not guaranteed to be gap-free; rollbacks, concurrency, and allocation behavior can leave gaps.
- A sequence is not a substitute for a constraint enforcing uniqueness of stored data.
- Example from the slides:

```sql
CREATE OR REPLACE SEQUENCE seq1;

SELECT seq1.NEXTVAL AS a,
       seq1.NEXTVAL AS b;
```

## Security and access control

Snowflake access control is role-based:

- **User:** an identity recognized by Snowflake, representing a person or program.
- **Role:** an entity to which privileges can be granted. Roles are assigned to users and can be granted to other roles, forming a role hierarchy.
- **Privilege:** a defined permission on an object, such as reading a table or creating a view.
- **Securable object:** an entity access can be granted on, such as a database, table, or view.

Grant only the object privileges needed by the role, then assign the role to the appropriate users. Stages, warehouses, tables, and file formats are objects subject to access control as well.

## Hands-on object example from the slides

The screenshots show a `CUSTOMER` table in a `TRAININGDB.SALES` schema, with columns such as customer key/name/address/nation key/phone/account balance/market segment/comment, and a CSV file loaded from a stage. The table preview showed roughly 150,000 rows. These names and counts are examples from the course environment, not requirements for a production schema.


## Rfam db

Rfam: [https://rfam.org/](https://rfam.org/)

The example connects to the public Rfam MySQL service, queries the `family` table, writes the result to CSV with pandas, then creates a Snowflake table and loads the file. Install the needed Python packages with:

```bash
pip install pymysql pandas snowflake-connector-python
```

```python
import os

import pandas as pd
import pymysql
import snowflake.connector

csv_path = "output.csv"

# Step 0: Read the public Rfam MySQL family table and export rows without a header.
mysql_conn = pymysql.connect(
    host="mysql-rfam-public.ebi.ac.uk",
    port=4497,
    user="rfamro",
    database="Rfam",
)
try:
    results = pd.read_sql_query("SELECT * FROM family", mysql_conn)
    results.to_csv(csv_path, index=False, header=False)
finally:
    mysql_conn.close()

# Step 1: Connect using environment variables configured outside this script.
conn = snowflake.connector.connect(
    user=os.environ["SNOWFLAKE_USER"],
    password=os.environ["SNOWFLAKE_PASSWORD"],
    account=os.environ["SNOWFLAKE_ACCOUNT"],
    warehouse=os.environ.get("SNOWFLAKE_WAREHOUSE", "COMPUTE_WH"),
    database="TRAININGDB",
)

try:
    cur = conn.cursor()
    try:
        # Steps 2–4: Create/select database and schema, then define the target table.
        cur.execute("CREATE DATABASE IF NOT EXISTS TRAININGDB")
        cur.execute("CREATE SCHEMA IF NOT EXISTS TRAININGDB.RFAM")
        cur.execute("USE SCHEMA TRAININGDB.RFAM")
        cur.execute("""
            CREATE TABLE IF NOT EXISTS FAMILY (
                rfam_acc VARCHAR(8) NOT NULL,
               ..
                auto_wiki NUMBER(10, 0),
                ...
                previous_id VARCHAR(100),
                cmbuild VARCHAR(100),
                cmcalibrate VARCHAR(100),
               ...
                match_pair_node BOOLEAN,
                hmm_tau NUMBER(10, 2),
                hmm_lambda NUMBER(10, 2),
                created DATETIME,
                updated TIMESTAMP
            )
        """)

        # Steps 5–6: Upload to the table stage, then load using a named CSV format.
        # Create TRAININGDB.SALES.CSV_FILE first, or use a matching inline format.
        cur.execute("USE WAREHOUSE COMPUTE_WH")
        cur.execute(f"PUT file://{os.path.abspath(csv_path)} @%FAMILY AUTO_COMPRESS=TRUE")
        cur.execute("""
            COPY INTO FAMILY
            FROM @%FAMILY
            FILE_FORMAT = (FORMAT_NAME = 'TRAININGDB.SALES.CSV_FILE')
        """)
    finally:
        cur.close()
finally:
    conn.close()
```

The original `DataLoading.py` uses a table stage (`@%FAMILY`) for upload and then `COPY INTO`. Its `CSV_FILE` file format must exist and match the exported CSV (including column separator, header handling, null marker, and compression). The `SELECT *` export depends on the Rfam source column order matching the Snowflake table definition; for a durable pipeline, specify source and target columns explicitly and validate row counts. `PUT` is intended for SnowSQL/driver clients that can access local files; for web UI or cloud-native ingestion, use an internal named stage, an external stage, or Snowpipe as appropriate. Never place account passwords or tokens directly in source code.

### Previewing a staged CSV

The worksheet screenshot demonstrates selecting positional fields from a staged CSV with a named file format. `$1`, `$2`, and so on refer to fields in each input row. The example aliases them as customer columns:

```sql
SELECT
    t.$1 AS C_CUSTKEY,
    t.$2 AS C_NAME,
   ...
FROM @SNOWFLAKE_STAGE/Customer_data.csv
  (FILE_FORMAT => 'CSV_FILE') AS t;
```

This query reads/inspects staged data; it does not insert rows into a table. For the Rfam example, use the Rfam stage path and map each positional field to the corresponding `FAMILY` column in the exported CSV order. To load rows, use `COPY INTO FAMILY` with the matching file format.

### Querying and printing JSON data

The screenshot queries a weather sample table where `V` contains semi-structured JSON/VARIANT data. It selects nested fields with colon paths and limits the result:

```sql
SELECT
    V,
    V:city.coord.lat       AS latitude,
    V:city.coord.lon       AS longitude,
   ...
FROM SNOWFLAKE_SAMPLE_DATA.WEATHER.WEATHER_14_TOTAL
LIMIT 500;
```

To print a VARIANT value as formatted JSON in Python, fetch the value and serialize it. Depending on the connector/version, a VARIANT may arrive as a Python dictionary/list or as a JSON string, so handle both:

```python
import json

cur = conn.cursor()
try:
    cur.execute("""
        SELECT V
        FROM SNOWFLAKE_SAMPLE_DATA.WEATHER.WEATHER_14_TOTAL
        LIMIT 1
    """)
    row = cur.fetchone()
    if row is not None:
        value = row[0]
        parsed = json.loads(value) if isinstance(value, str) else value
        print(json.dumps(parsed, indent=2, ensure_ascii=False, default=str))
finally:
    cur.close()
```

For a particular nested field, select it directly (for example `V:city.name`) and cast to a SQL string when a plain scalar is needed: `V:city.name::STRING AS city_name`. JSON path expressions return VARIANT values until explicitly cast.

### JavaScript stored procedure example

The screenshot defines a JavaScript stored procedure that aggregates staged customer CSV data by nation and market segment, executes a `CREATE OR REPLACE TABLE AS SELECT`, and returns the affected row count. It assumes the stage and named CSV file format already exist and that the CSV fields are in the expected order:

```sql
CREATE OR REPLACE PROCEDURE ACCOUNTBAL_REFRESH()
  RETURNS FLOAT NOT NULL
  LANGUAGE JAVASCRIPT
AS
$$
var query = `
  CREATE OR REPLACE TABLE AccountBalance_MktSegment_Nation AS
  SELECT t.$4 AS C_NATIONKEY,
         t.$7 AS C_MKTSEGMENT,
         SUM(t.$6::FLOAT) AS C_ACCTBAL
  FROM @SNOWFLAKE_STAGE/Customer_data.csv
    (FILE_FORMAT => 'CSV_FILE') AS t
  GROUP BY t.$4, t.$7
`;

var statement = snowflake.createStatement({sqlText: query});
var response = statement.execute();
response.next();
var row_count = response.getColumnValue(1);
return row_count;
$$;
```

Call it with:

```sql
CALL ACCOUNTBAL_REFRESH();

show procedures
```

The procedure’s `RETURNS FLOAT` declaration describes the declared return type; row-count values are often more naturally represented as an integer type, so choose a return type appropriate to the expected result and verify compatibility with the procedure API. `CREATE OR REPLACE TABLE` replaces the output table whenever the procedure runs. Use a suitably qualified stage and table name, and grant the procedure and stage permissions required by the selected execution rights model.

### Schedule the procedure with a Snowflake task

The screenshot creates a task that uses `COMPUTE_WH`, runs every 60 minutes, and calls the procedure:

```sql
CREATE OR REPLACE TASK ACCOUNTBAL_REFRESH_TASK
  WAREHOUSE = COMPUTE_WH
  SCHEDULE = '60 MINUTE'
AS
  CALL ACCOUNTBAL_REFRESH();
```

Newly created tasks are typically suspended. Resume it to start scheduled runs, then inspect task history and failures:

```sql
ALTER TASK ACCOUNTBAL_REFRESH_TASK RESUME;
-- To pause it later:
ALTER TASK ACCOUNTBAL_REFRESH_TASK SUSPEND;
show tasks;
describe task ...
```

Ensure the task owner role has privileges on the warehouse, procedure, and referenced stage/table objects. Scheduled execution uses the task owner role’s privileges. The warehouse and task schedule affect compute usage.


## transformation
<img src="https://i.ibb.co/rK5HJSH9/image.png" alt="image" border="0">


## oDbc
<img src="https://i.ibb.co/wV9zTdn/image.png" alt="image" border="0">

powerbi snowflake 

excel odbc

dbeaver jdbc driver



## Glossary

| Term | Meaning |
|---|---|
| Data warehouse | A system that integrates data for analysis and reporting. |
| ETL | Extract data, transform it, then load it into the destination. |
| ELT | Extract and load data, then transform it in the destination platform. |
| OLTP | Transaction-oriented processing for operational applications. |
| OLAP | Analytical processing over larger datasets. |
| Virtual warehouse | Independent Snowflake compute used to execute workloads. |
| Micro-partition | A Snowflake-managed physical storage unit with columnar data and metadata. |
| Pruning | Skipping micro-partitions that cannot satisfy a query predicate. |
| Stage | A Snowflake or external file location used in data movement. |
| File format | A named or inline definition of how file data is encoded and parsed. |
| MVCC | Multi-version concurrency control, retaining versions to support concurrent consistent reads. |
| Snapshot isolation | A transaction reads from a consistent snapshot taken at transaction start. |
