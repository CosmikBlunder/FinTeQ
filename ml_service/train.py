import os
import numpy as np
import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, roc_auc_score

MODEL_OUT = os.path.join(os.path.dirname(__file__),'model.pkl')

def generate_synthetic_fraud(n=2000, fraud_ratio=0.08, seed=0):
    rng = np.random.RandomState(seed)
    X = rng.normal(size=(n,10))
    y = rng.rand(n) < fraud_ratio
    return X, y.astype(int)

def train_and_save(n=2000):
    X,y = generate_synthetic_fraud(n)
    X_train, X_test, y_train, y_test = train_test_split(X,y,test_size=0.2,random_state=0)
    clf = RandomForestClassifier(n_estimators=200, random_state=0, n_jobs=-1)
    clf.fit(X_train,y_train)
    preds = clf.predict(X_test)
    prob = clf.predict_proba(X_test)[:,1]
    print(classification_report(y_test,preds))
    try:
        print('ROC AUC:', roc_auc_score(y_test, prob))
    except Exception:
        pass
    joblib.dump(clf, MODEL_OUT)
    print('Saved model to', MODEL_OUT)
    return clf

if __name__=='__main__':
    train_and_save()
