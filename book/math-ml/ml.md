Hands-On_Machine_Learning_with_Scikit-Learn-Keras-and-TensorFlow-2nd-Edition-Aurelien-Geron

## Preprocess
also see https://github.com/kurtzace/Diary2021/issues/5
`.value_counts()`

`describe() # count/mean/std/max% `


train test split
```
def split_train_test(data, test_ratio):
    shuffled_indices = np.random.permutation(len(data))
    test_set_size = int(len(data) * test_ratio)
    test_indices = shuffled_indices[:test_set_size]
    train_indices = shuffled_indices[test_set_size:]
    return data.iloc[train_indices], data.iloc[test_indices]

# put that instance in the test set if the hash is lower than or equal to 20% of the maximum hash value
from zlib import crc32
def test_set_check(identifier, test_ratio):
    return crc32(np.int64(identifier)) & 0xffffffff < test_ratio * 2**32


housing_with_id = housing.reset_index() # adds an `index` column
```

cat
`housing["income_cat"] = pd.cut(housing["median_income"], bins=[0., 1.5, 3.0, 4.5, 6., np.inf], labels=[1, 2, 3, 4, 5])`


```
from sklearn.model_selection import StratifiedShuffleSplit
split = StratifiedShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
for train_index, test_index in split.split(housing, housing["income_cat"]):
```

### clean
```
housing.dropna(subset=["total_bedrooms"]) # option 1
housing.drop("total_bedrooms", axis=1) # option 2
median = housing["total_bedrooms"].median() # option 3
housing["total_bedrooms"].fillna(median, inplace=True)

or

from sklearn.impute import SimpleImputer
imputer = SimpleImputer(strategy="median")
imputer.fit(housing_num)
X = imputer.transform(housing_num)
housing_tr = pd.DataFrame(X, columns=housing_num.columns, index=housing_num.index)
```


text
```
ordinal_encoder.fit_transform(housing_cat) ## 0...4...
OneHotEncoder().fit_transform(housing_cat) ## sparse matrix
from sklearn.base import BaseEstimator, TransformerMixin ## see page 98
```
Scaling numerical features

- Min-Max scaling maps the observed range to `[0, 1]` (for a different range `[a, b]`, use `a + (x - min) * (b - a) / (max - min)`). It preserves the shape of the distribution, but is sensitive to outliers.
- Standardization centers values at mean 0 and scales them to standard deviation 1. It does not bound values to a fixed range and is also affected by outliers.

Formulas (fit `min`, `max`, `mean`, and `std` on the training data):

```text
Min-Max:       x_scaled = (x - min) / (max - min)
Standardize:   z = (x - mean) / std
```

Simplest pandas example for one column:

```python
x = df["feature"]
minmax = (x - x.min()) / (x.max() - x.min())
standardized = (x - x.mean()) / x.std(ddof=0)
or
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
nump= Pipeline([ ]).fit_transform(housing_num)

from sklearn.compose import ColumnTransformer
cat_attribs = ["ocean_proximity"]
full_pipeline = ColumnTransformer([("num", num_pipeline, num_attribs),("cat", OneHotEncoder(),cat_attribs),
])
housing_prepared = full_pipeline.fit_transform(housing)
```

For machine learning, fit the scaling values on the training set and reuse them on validation/test data to avoid data leakage.


## Plot
radius of each circle represents the district’s population (option s)

```
housing.plot(kind="scatter", x="longitude", y="latitude", alpha=0.4,
s=housing["population"]/100, label="population", figsize=(10,7),
c="median_house_value", cmap=plt.get_cmap("jet"), colorbar=True,
)
plt.legend()


from pandas.plotting import scatter_matrix
## dialognal is pandas displays a histogram of each attribute

```

## Stats

housing.corr()


## ML
```
lin_reg = LinearRegression()/DecisionTreeRegressor()/RandomForestRegressor
lin_reg.fit(housing_prepared, housing_labels)
lin_reg.predict(some_data_prepared))
 from sklearn.metrics import mean_squared_error
 housing_predictions = lin_reg.predict(housing_prepared)
 lin_mse = mean_squared_error(housing_labels, housing_predictions)
 lin_rmse = np.sqrt(lin_mse)

 from sklearn.model_selection import cross_val_score
scores = cross_val_score(tree_reg, housing_prepared, housing_labels,
scoring="neg_mean_squared_error", cv=10) # picking a different fold for evaluation every time and training on the other 9 folds
tree_rmse_scores = np.sqrt(-scores)
joblib.dump(my_model, "my_model.pkl")


from sklearn.model_selection import GridSearchCV /  RandomizedSearchCV
param_grid = [
{'n_estimators': [3, 10, 30], 'max_features': [2, 4, 6, 8]},
{'bootstrap': [False], 'n_estimators': [3, 10], 'max_features': [2, 3, 4]},
]
GridSearchCV(forest_reg, param_grid, cv=5,
scoring='neg_mean_squared_error',
return_train_score=True)

grid_search.best_estimator_

 cvres = grid_search.cv_results_
 grid_search.best_estimator_.feature_importances_ #page 109
```

## classi
```
dataset = fetch_openml(name="iris", version=version, as_frame=True)
X = dataset.data
 y = dataset.target


# mnist
some_digit.reshape(28, 28)


sgd_clf = SGDClassifier(random_state=42)


from sklearn.model_selection import StratifiedKFold
skfolds = StratifiedKFold(n_splits=3, random_state=42) ## contain a representative ratio of each class
```


confusion matrix
```
from sklearn.model_selection import cross_val_predict
y_train_pred = cross_val_predict(sgd_clf, X_train, y_train_5, cv=3)
from sklearn.metrics import confusion_matrix
confusion_matrix(y_train_5, y_train_pred)
```


A confusion matrix is a grid where:

Rows represent actual classes.
Columns represent predicted classes
TP (True Positive): Actual positive, predicted positive.
TN (True Negative): Actual negative, predicted negative.
FP (False Positive): Actual negative, predicted positive (Type I error).
FN (False Negative): Actual positive, predicted negative (Type II error).

| Actual \ Predicted  |      Predicted Positive |        Predicted Negative |      Total Actual |
| :------------------ | ----------------------: | ------------------------: | ----------------: |
| **Actual Positive** | **850 (True Positive)** |       50 (False Negative) |               900 |
| **Actual Negative** |     30 (False Positive) | **9,020 (True Negative)** |             9,050 |
| **Total Predicted** |                     880 |                     9,070 | **9,950 (Total)** |

![alt text](image-1.png)
![alt text](image.png)
![alt text](image-2.png)

Accuracy: (TP + TN) / (TP + TN + FP + FN)
Precision: TP / (TP + FP)
Recall (Sensitivity): TP / (TP + FN)
F1‑Score: 2·Precision·Recall / (Precision + Recall)


ROC Curve
The receiver operating characteristic (ROC)
![alt text](image-3.png)
>>> from sklearn.metrics import roc_auc_score
>>> roc_auc_score(y_train_5, y_scores)


decision_function()

method="predict_proba"


 one-versus-the-rest (OvR) `from sklearn.multiclass import OneVsRestClassifier`

OvO N × (N – 1) / 2 classifiers. 



 multilabel classification system.: KNeighborsClassifier

## prod
 trigger an alert if more and more inputs are missing a feature, or if its mean or
standard deviation drifts too far from the training set, or a categorical feature starts
containing new categories