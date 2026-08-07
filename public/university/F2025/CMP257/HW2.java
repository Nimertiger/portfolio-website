import java.io.*;
import java.util.*;

public class MagicSquareChecker {

    public static int[][] readSquare(String filename) throws IOException {
        List<int[]> rows = new ArrayList<>();

        try (BufferedReader br = new BufferedReader(new FileReader(filename))) {
            String line;

            while ((line = br.readLine()) != null) {
                String[] parts = line.trim().split("\t");
                
                int[] row = new int[parts.length];
                for (int i = 0; i < parts.length; i++) {
                    row[i] = Integer.parseInt(parts[i]);
                }
                rows.add(row);
            }
        }

        int n = rows.size();
        for (int[] row : rows) {
            if (row.length != n) {
                throw new IOException("Invalid square format in file: " + filename);
            }
        }

        int[][] matrix = new int[n][n];
        for (int i = 0; i < n; i++) matrix[i] = rows.get(i);

        return matrix;
    }

    public static String checkMagicSquare(int[][] m) {
        int n = m.length;
        int magicSum = 0;

        for (int j = 0; j < n; j++) {
            magicSum += m[0][j];
        }

        for (int i = 1; i < n; i++) {
            int rowSum = 0;
            for (int j = 0; j < n; j++) rowSum += m[i][j];
            if (rowSum != magicSum) return "false";
        }

        for (int j = 0; j < n; j++) {
            int colSum = 0;
            for (int i = 0; i < n; i++) colSum += m[i][j];
            if (colSum != magicSum) return "false";
        }

        int diag1 = 0;
        for (int i = 0; i < n; i++) diag1 += m[i][i];
        if (diag1 != magicSum) return "false";

        int diag2 = 0;
        for (int i = 0; i < n; i++) diag2 += m[i][n - 1 - i];
        if (diag2 != magicSum) return "false";

        return "true," + magicSum;
    }

    public static void writeResult(String filename, String result) throws IOException {
        try (PrintWriter pw = new PrintWriter(new FileWriter(filename))) {
            pw.println(result);
        }
    }

    public static void main(String[] args) {
        String[] inputs = {"square1.txt", "square2.txt", "square3.txt"};
        String[] outputs = {"output1.txt", "output2.txt", "output3.txt"};

        for (int i = 0; i < inputs.length; i++) {
            try {
                int[][] matrix = readSquare(inputs[i]);
                String result = checkMagicSquare(matrix);
                writeResult(outputs[i], result);
            } catch (IOException e) {
                System.out.println("Error processing file: " + inputs[i]);
                e.printStackTrace();
            }
        }
    }
}

