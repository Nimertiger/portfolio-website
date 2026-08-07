#include <iostream>
#include <string>
#include <vector>

using namespace std;

#define pb push_back
#define endl "\n"
#define none "undefined"
class Car{
	private:
		string model;
		int year;
		double price;
		vector<string> features;
		static int num_feats;
	public:
		Car(){
			model = none;
			year = 2000;
			price = sizeof(double);
			features = {};
			

		}
		Car(string m, int y, double p, vector<string> f): model(m), year(y), price(p),features(f){}
		void set_model(string m){
			model = m;
		}
		void set_year(int y){
			year = y;
		}
		void set_features(){
			string x;
			cout << "\nplease enter the features: ";
			while(cin>>x&&x!="-1"){
				features.push_back(x);
			}
		}
		static void set_num_feats(int x){
			num_feats = x;
		}
		string get_model(){
			return model;
		}
		int get_year(){
			return year;
		}
		void get_features(){
			for(auto x: features){
				cout << x << endl;
			}
		}
		static int get_num_feats(){
			return num_feats;
		}
};

int Car::num_feats = 0;




signed main(){


	Car c1;
	vector<string> x{"fast", "expensive","classy"};
	Car c2("maybach",2019, 1921348.87, x);
	c1.set_year(1991);
	cout << "c1 year " << c1.get_year() << endl;
	
	cout<<"setting c1 features... " << endl;	
	c1.set_features();
	cout <<"setting c2 features... " << endl;
	c2.set_features();
	cout << "c1 features: ";
	c1.get_features();cout<<endl;
	cout << "c2 features: " << endl;
	c2.get_features();
	cout<<endl;







	return 0;
}
