# tidelog

Summarise the CSV files a tide gauge exports.

    tidelog summary testdata/sample.csv
    tidelog summary --station HBR-02 export.csv

Input columns: `station,timestamp,height_m`. Rows with an empty height are skipped
(the gauge writes them when the sensor is fouled).
