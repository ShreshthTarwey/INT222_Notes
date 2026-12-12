#include <bits/stdc++.h>
using namespace std;

bool solve(int idx, long long sum, int count, const vector<long long>& arr, long long target) {
    int n = arr.size();

    if (idx == n) {
        return (sum == target && count > 0 && count < n);
    }
    bool take = solve(idx + 1, sum, count, arr, target);
    bool notTake = solve(idx+1, sum+arr[idx], count+1, arr, target);
    return (take || notTake);

}

int main() {
    int n;
    cin >> n;
    int total = 0;
    vector<long long> arr(n);
    for (int i = 0; i < n; i++){
        cin >> arr[i];
        total+=arr[i];
    }
        

    long long target;
    cin >> target;


    
    if (total != 2 * target) {
        cout << "No";
        return 0;
    }

    if (solve(0, 0, 0, arr, target))
        cout << "Yes";
    else
        cout << "No";

    return 0;
}
