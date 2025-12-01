from sklearn.tree import DecisionTreeClassifier


X = [[22, 25000], [35, 60000], [28, 40000], [40, 80000], [23, 20000]]

y = [1, 0, 1, 0, 1]


model = DecisionTreeClassifier()
model.fit(X, y)


test_input = [[25, 50000]]
prediction = model.predict(test_input)


print("Prediction:", prediction[0])