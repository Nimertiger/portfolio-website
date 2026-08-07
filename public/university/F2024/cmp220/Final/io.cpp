#include <bits/stdc++.h>
#include <string>


using namespace std;


vector<double> readVector(const char* filename){
    ifstream inf{filename};
    if(!inf){
        cerr << "oops error" << "\n";
        exit(1);
    }
    vector<double> vec;
    double x;
    while(inf >> x){
        vec.push_back(x);
    }
    inf.close();
    return vec;

}

void printStatistics(const vector<double>& v, const char* filename){
    
    ofstream opf{filename};
    double avg = 0, stdv = 0;
    if(!opf){
        cerr << "oops error" << "\n";
        exit(1);
    }
    for(int i = 0;i<v.size();i++){
        avg += v[i];
    }
    avg = avg / v.size();
    for(int i = 0;i<v.size();i++){
        stdv += pow( (v[i]- avg) ,2);
    }
    stdv = sqrt(stdv / v.size());
    opf << "the average is: "<< avg << "\n";
    opf << "the stadard deviation is: " << stdv << "\n";
}

int main (){
    

    vector<double> a = readVector("input.txt");
    printStatistics(a, "output.txt");


    return 0;
}