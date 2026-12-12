#include <cmath>
#include <cstdio>
#include <vector>
#include <iostream>
#include <algorithm>
using namespace std;



// int solve(int L, int R){
//     int sum = 0;
//     for(int i=L;i<=R;i++){
//         if(isPrime(i)){
//             sum+=i;
//         }
//     }
//     return sum;
// }


int main() {
long long L, R;
cin >> L >> R;


long long limit = sqrt(R);
vector<bool> mark(limit + 1, false);
vector<long long> primes;

for (long long i = 2; i <= limit; i++) {
    if (!mark[i]) {
        primes.push_back(i);
        for (long long j = i * i; j <= limit; j += i)
            mark[j] = true;
    }
}


vector<bool> isPrime(R - L + 1, true);

for (long long p : primes) {
    long long start = max(p*p,((L+p-1)/p)*p);
    // int start = (L/p) * p;
    // if(start<L){
    //     start+=L;
    // }
    for (long long j = start; j<=R; j+=p)
        isPrime[j-L] = false;
}

if (L==1)
    isPrime[0] = false;

long long sum = 0;
for (long long i = 0; i <= R - L; i++) {
    if (isPrime[i])
        sum += (L+i);
}

cout << sum;
return 0;


}







